const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const deviceController = require('../controllers/deviceController');

// All device routes act only on the logged-in user's own tokens.
router.use(protect);

// @route POST /api/devices    body {token, platform, app_version?} -> 204 (register or refresh)
router.post('/', deviceController.registerDevice);
// @route DELETE /api/devices  body {token} -> 204
router.delete('/', deviceController.deleteDevice);

module.exports = router;
