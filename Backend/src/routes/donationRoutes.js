const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const donationController = require('../controllers/donationController');
const upload = require('../middlewares/uploadMiddleware'); // Assumes multer is configured

// @desc    A user uploads their own donation certificate
// @route   POST /api/donations
// @access  Private (all roles)
router.post(
  '/',
  protect,
  upload.certificate('certificate'), // 5 MB, in memory; validated before storage
  donationController.createDonation
);

// @desc    Stream a donation certificate (owner, the owner's tutor/HoD, or admin)
// @route   GET /api/donations/:id/certificate
// @access  Private; everyone else gets 404
router.get('/:id/certificate', protect, donationController.getCertificateFile);

// @desc    A user gets their own donation history
// @route   GET /api/donations/me
// @access  Private (all roles)
router.get('/me', protect, donationController.getMyDonations);

module.exports = router;