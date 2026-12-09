// src/controllers/deviceController.js
// NEX-67 / P1.2: FCM device tokens for the logged-in user (security review F13).
// - user_id always comes from req.user, never from the body.
// - Registering a token that another account had rebinds it to the caller: the token
//   identifies an app install, and only the current login on that device should get pushes.
// - Delete takes the token in the body (not the URL, which is logged) and only removes
//   the caller's own row. It returns 204 either way, so it reveals nothing about other users.
const { sequelize } = require('../models');

const PLATFORMS = ['android', 'ios'];
const MAX_DEVICES_PER_USER = 5;
const TOKEN_RE = /^[\x21-\x7E]{1,4096}$/; // printable ASCII, no whitespace
const APP_VERSION_RE = /^[0-9A-Za-z.+_-]{1,32}$/;

const bad = (res, errors) =>
  res.status(400).json({ message: 'Invalid device registration', code: 'VALIDATION_ERROR', errors });

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// @route POST /api/devices  body {token, platform, app_version?}  -> 204
exports.registerDevice = async (req, res) => {
  const body = isPlainObject(req.body) ? req.body : {};
  const { token, platform } = body;
  const appVersion = body.app_version ?? null;
  const errors = [];
  if (typeof token !== 'string' || !TOKEN_RE.test(token)) errors.push({ field: 'token', message: 'required, up to 4096 printable characters' });
  if (!PLATFORMS.includes(platform)) errors.push({ field: 'platform', message: `must be one of ${PLATFORMS.join(', ')}` });
  if (appVersion !== null && (typeof appVersion !== 'string' || !APP_VERSION_RE.test(appVersion))) {
    errors.push({ field: 'app_version', message: 'up to 32 characters: letters, digits, . + _ -' });
  }
  if (errors.length) return bad(res, errors);

  try {
    await sequelize.transaction(async (transaction) => {
      // Serialise registrations per user so the device cap below is exact.
      await sequelize.query('SELECT pg_advisory_xact_lock(hashtext(\'device_tokens\'), :userId)', {
        replacements: { userId: req.user.id }, transaction,
      });
      await sequelize.query(
        `INSERT INTO device_tokens (user_id, token, platform, app_version, last_seen_at, created_at, updated_at)
         VALUES (:userId, :token, :platform, :appVersion, now(), now(), now())
         ON CONFLICT (token) DO UPDATE SET
           user_id = EXCLUDED.user_id,
           platform = EXCLUDED.platform,
           app_version = EXCLUDED.app_version,
           last_seen_at = EXCLUDED.last_seen_at,
           updated_at = EXCLUDED.updated_at`,
        { replacements: { userId: req.user.id, token, platform, appVersion }, transaction }
      );
      // Keep only the most recently seen devices for this user.
      await sequelize.query(
        `DELETE FROM device_tokens WHERE id IN (
           SELECT id FROM device_tokens WHERE user_id = :userId
           ORDER BY last_seen_at DESC, id DESC OFFSET :max)`,
        { replacements: { userId: req.user.id, max: MAX_DEVICES_PER_USER }, transaction }
      );
    });
    res.status(204).end();
  } catch (error) {
    console.error('Error registering device:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route DELETE /api/devices  body {token}  -> 204
exports.deleteDevice = async (req, res) => {
  const token = isPlainObject(req.body) ? req.body.token : undefined;
  if (typeof token !== 'string' || !TOKEN_RE.test(token)) {
    return bad(res, [{ field: 'token', message: 'required, up to 4096 printable characters' }]);
  }
  try {
    await sequelize.query('DELETE FROM device_tokens WHERE token = :token AND user_id = :userId', {
      replacements: { token, userId: req.user.id },
    });
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting device:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.MAX_DEVICES_PER_USER = MAX_DEVICES_PER_USER;
