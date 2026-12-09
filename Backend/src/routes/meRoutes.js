const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const notificationPreferenceController = require('../controllers/notificationPreferenceController');

// "/api/me/*": everything here is scoped to req.user.id.
router.use(protect);

router.get('/notification-preferences', notificationPreferenceController.getPreferences);
router.put('/notification-preferences', notificationPreferenceController.updatePreferences);

module.exports = router;
