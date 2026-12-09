// src/controllers/notificationRulesController.js
// NEX-67 / P1.3b: GET/PUT /api/admin/notification-rules (admin with manage_requests, or super_admin).
const { getRules, updateRules } = require('../services/notificationRules');

// @route GET /api/admin/notification-rules
exports.getNotificationRules = async (req, res) => {
  try {
    res.status(200).json(await getRules());
  } catch (error) {
    console.error('Error fetching notification rules:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route PUT /api/admin/notification-rules  (partial update; returns the full object)
exports.updateNotificationRules = async (req, res) => {
  try {
    const result = await updateRules(req.body);
    if (result.errors) {
      return res.status(400).json({ message: 'Invalid notification rules', code: 'VALIDATION_ERROR', errors: result.errors });
    }
    console.log(`[notificationRules] updated by user ${req.user.id}: ${Object.keys(req.body).join(', ')}`);
    res.status(200).json(result.rules);
  } catch (error) {
    console.error('Error updating notification rules:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
