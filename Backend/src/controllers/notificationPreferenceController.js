// src/controllers/notificationPreferenceController.js
// NEX-67 / P1.3a: GET/PUT /api/me/notification-preferences. Always scoped to req.user.id.
const { UserNotificationPref } = require('../models');
const { getRules } = require('../services/notificationRules');

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const FIELDS = ['push_enabled', 'quiet_start', 'quiet_end', 'tz', 'unavailable_until', 'critical_bypass_ok'];
const DEFAULT_TZ = 'Asia/Kolkata';
const MAX_UNAVAILABLE_DAYS = 366;

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function isValidTimeZone(tz) {
  if (typeof tz !== 'string' || tz.length === 0 || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch (e) {
    return false;
  }
}

// 'YYYY-MM-DD' for "today" in the given IANA time zone.
const todayIn = (tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(new Date());

function isRealDate(s) {
  if (typeof s !== 'string' || !DATE.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

const addDays = (ymd, n) => {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

// DB TIME comes back as 'HH:MM:SS'; the API uses 'HH:MM'.
const hhmm = (t) => (t == null ? null : String(t).slice(0, 5));

async function defaults() {
  const rules = await getRules();
  return {
    push_enabled: true,
    quiet_start: rules.default_quiet_hours.start,
    quiet_end: rules.default_quiet_hours.end,
    tz: DEFAULT_TZ,
    unavailable_until: null,
    critical_bypass_ok: true,
  };
}

const toDto = (row) => ({
  push_enabled: row.push_enabled,
  quiet_start: hhmm(row.quiet_start),
  quiet_end: hhmm(row.quiet_end),
  tz: row.tz,
  unavailable_until: row.unavailable_until || null,
  critical_bypass_ok: row.critical_bypass_ok,
});

async function currentPrefs(userId) {
  const row = await UserNotificationPref.findByPk(userId);
  return row ? toDto(row) : defaults();
}

/** Validates a partial update against the user's current prefs. Returns { errors } or { prefs }. */
function mergeAndValidate(current, body) {
  if (!isPlainObject(body)) return { errors: [{ field: '(body)', message: 'must be a JSON object' }] };
  const keys = Object.keys(body);
  const errors = [];
  if (keys.length === 0) errors.push({ field: '(body)', message: 'no fields to update' });
  for (const k of keys) if (!FIELDS.includes(k)) errors.push({ field: k, message: 'unknown field' });
  if (errors.length) return { errors };

  const p = { ...current, ...body };

  if (typeof p.push_enabled !== 'boolean') errors.push({ field: 'push_enabled', message: 'must be a boolean' });
  if (typeof p.critical_bypass_ok !== 'boolean') errors.push({ field: 'critical_bypass_ok', message: 'must be a boolean' });
  if (!isValidTimeZone(p.tz)) errors.push({ field: 'tz', message: 'must be a valid IANA time zone, e.g. Asia/Kolkata' });

  for (const f of ['quiet_start', 'quiet_end']) {
    if (p[f] !== null && !HHMM.test(p[f])) errors.push({ field: f, message: 'must be HH:MM (24 h) or null' });
  }
  if (!errors.some((e) => e.field.startsWith('quiet_'))) {
    if ((p.quiet_start === null) !== (p.quiet_end === null)) {
      errors.push({ field: 'quiet_start', message: 'quiet_start and quiet_end must both be set, or both null to turn quiet hours off' });
    } else if (p.quiet_start !== null && p.quiet_start === p.quiet_end) {
      errors.push({ field: 'quiet_end', message: 'quiet_end must differ from quiet_start' });
    }
  }

  if (p.unavailable_until !== null) {
    if (!isRealDate(p.unavailable_until)) {
      errors.push({ field: 'unavailable_until', message: 'must be a date YYYY-MM-DD or null' });
    } else if ('unavailable_until' in body && isValidTimeZone(p.tz)) {
      const today = todayIn(p.tz);
      if (p.unavailable_until < today) {
        errors.push({ field: 'unavailable_until', message: 'must not be in the past' });
      } else if (p.unavailable_until > addDays(today, MAX_UNAVAILABLE_DAYS)) {
        errors.push({ field: 'unavailable_until', message: `must be within ${MAX_UNAVAILABLE_DAYS} days` });
      }
    }
  }

  return errors.length ? { errors } : { prefs: p };
}

// @route GET /api/me/notification-preferences
exports.getPreferences = async (req, res) => {
  try {
    res.status(200).json(await currentPrefs(req.user.id));
  } catch (error) {
    console.error('Error fetching notification preferences:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route PUT /api/me/notification-preferences  (partial update; returns the full object)
exports.updatePreferences = async (req, res) => {
  try {
    const result = mergeAndValidate(await currentPrefs(req.user.id), req.body);
    if (result.errors) {
      return res.status(400).json({ message: 'Invalid notification preferences', code: 'VALIDATION_ERROR', errors: result.errors });
    }
    const [row] = await UserNotificationPref.upsert({ user_id: req.user.id, ...result.prefs }, { returning: true });
    res.status(200).json(toDto(row));
  } catch (error) {
    console.error('Error updating notification preferences:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

exports._internal = { mergeAndValidate, isValidTimeZone };
