const fs = require('fs');
const { Donation, User, Batch } = require('../models');
const { saveCertificate, resolveCertificate, EXT_BY_MIME } = require('../services/certificateStorage');
const { sendTutorNewDonationEmail } = require('../services/emailerService');

const certificateApiPath = (id) => `/api/donations/${id}/certificate`;

// Never expose the on-disk name; API path for uploads, 'camp_entry' kept as-is.
function toPublicDonation(d) {
  const o = typeof d.toJSON === 'function' ? d.toJSON() : { ...d };
  delete o.certificate_path;
  delete o.certificate_sha256;
  if (o.certificate_url !== 'camp_entry') o.certificate_url = certificateApiPath(o.id);
  return o;
}
exports.toPublicDonation = toPublicDonation;

// @desc    A user uploads their own donation certificate
exports.createDonation = async (req, res) => {
  // --- UPDATED: Get description & blood_request_id ---
  const { donation_date, description, blood_request_id } = req.body;
  const user_id = req.user.id;

  if (!donation_date) {
    return res.status(400).json({ message: 'Donation date is required.' });
  }
  if (!req.file) {
    return res.status(400).json({ message: 'Certificate file is required.' });
  }

  let stored;
  try {
    stored = await saveCertificate(req.file.buffer);
  } catch (err) {
    if (err.code === 'CERT_TOO_LARGE') return res.status(413).json({ code: err.code, message: err.message });
    if (err.code === 'CERT_TYPE_NOT_ALLOWED') return res.status(415).json({ code: err.code, message: err.message });
    console.error('Certificate storage error:', err.message);
    return res.status(500).json({ message: 'Could not store certificate.' });
  }

  try {
    const newDonation = await Donation.create({
      user_id,
      donation_date,
      certificate_url: 'pending',
      ...stored,
      status: 'pending',
      description: description || null,
      blood_request_id: blood_request_id || null // Link to request if provided
    });
    newDonation.certificate_url = certificateApiPath(newDonation.id);
    await newDonation.save({ fields: ['certificate_url'] });

    // Notify Tutor (logic remains same)
    if (req.user.role === 'student') {
      const student = await User.findByPk(user_id, {
        include: {
          model: Batch,
          as: 'StudentBatch',
          include: { model: User, as: 'ClassTutor', attributes: ['email', 'name'] }
        }
      });

      if (student.StudentBatch && student.StudentBatch.ClassTutor && student.StudentBatch.ClassTutor.email) {
        await sendTutorNewDonationEmail(student.StudentBatch.ClassTutor, req.user, newDonation);
      }
    }

    // Send Appreciation Email to User (fire and forget)
    try {
      await sendAppreciationEmail(req.user, newDonation);
    } catch (err) {
      console.error("Failed to send appreciation email", err);
    }

    res.status(201).json({
      message: 'Donation uploaded and pending approval.',
      donation: toPublicDonation(newDonation)
    });
  } catch (error) {
    console.error('Create Donation Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.findAll({
      where: { user_id: req.user.id },
      order: [['donation_date', 'DESC']]
    });
    res.status(200).json(donations.map(toPublicDonation));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const ADMIN_ROLES = ['admin', 'super_admin'];

// Owner, admins, or the faculty_admin (tutor/HoD) responsible for the owner's batch.
async function canReadCertificate(user, donation) {
  if (donation.user_id === user.id) return true;
  if (ADMIN_ROLES.includes(user.role)) return true;
  if (user.role === 'faculty_admin') {
    const owner = await User.findByPk(donation.user_id, { attributes: ['id', 'batch_id'] });
    if (!owner || !owner.batch_id) return false;
    // Lazy require: facultyAdminController imports models too.
    const { getAuthorizedBatches } = require('./facultyAdminController');
    const batches = await getAuthorizedBatches(user.id);
    return batches.some(b => b.id === owner.batch_id);
  }
  return false;
}

// @desc    Stream a donation certificate after an authorization check.
// @route   GET /api/donations/:id/certificate
exports.getCertificateFile = async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.set('X-Content-Type-Options', 'nosniff');
  const notFound = () => res.status(404).json({ code: 'NOT_FOUND', message: 'Certificate not found.' });

  const id = Number.parseInt(req.params.id, 10);
  if (!Number.isSafeInteger(id) || id <= 0 || String(id) !== req.params.id) return notFound();

  try {
    const donation = await Donation.findByPk(id);
    // Same 404 for missing and not-yours, so ids cannot be probed.
    if (!donation || !(await canReadCertificate(req.user, donation))) return notFound();

    if (donation.certificate_url === 'camp_entry') {
      return res.status(404).json({ code: 'CERT_NOT_ISSUED', message: 'E-certificate pending.' });
    }
    if (!donation.certificate_path) return notFound(); // legacy file lost before migration

    const file = resolveCertificate(donation.certificate_path);
    if (!file || !fs.existsSync(file)) return notFound();

    const mime = donation.certificate_mime || 'application/octet-stream';
    res.set('Content-Type', mime);
    // Legacy files of unknown type are forced to download, never rendered.
    const disposition = EXT_BY_MIME[mime] ? 'inline' : 'attachment';
    res.set('Content-Disposition', `${disposition}; filename="certificate-${donation.id}${EXT_BY_MIME[mime] || ''}"`);
    fs.createReadStream(file)
      .on('error', () => { if (!res.headersSent) notFound(); else res.destroy(); })
      .pipe(res);
  } catch (error) {
    console.error('Certificate stream error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};