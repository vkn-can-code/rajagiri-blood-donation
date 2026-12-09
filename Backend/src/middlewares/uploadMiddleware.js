const multer = require('multer');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { MAX_CERT_BYTES } = require('../services/certificateStorage');

// CSV imports: written to the OS temp dir (never a statically served folder);
// controllers delete the file after parsing.
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, os.tmpdir()),
  filename: (req, file, cb) => cb(null, 'import-' + crypto.randomUUID() + '.csv'),
});

const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024, files: 1 } });

// Certificates: held in memory (max 5 MB) so they can be type-checked and
// stripped of metadata before being written to private storage.
const certificateMulter = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_CERT_BYTES, files: 1 },
});

upload.certificate = (field) => (req, res, next) => {
  certificateMulter.single(field)(req, res, (err) => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ code: 'CERT_TOO_LARGE', message: 'Certificate must be 5 MB or smaller.' });
    }
    return res.status(400).json({ code: 'UPLOAD_INVALID', message: err.message });
  });
};

module.exports = upload;
