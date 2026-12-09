// src/services/notificationRules.js
// NEX-67 / P1.3b: typed, whitelisted notification-matching rules stored in SystemSettings.
// Each top-level rule is one SystemSettings row: key `notification_rules.<name>`, JSON value.
// This module only stores and validates the rules. The matching engine (NEX-48 / NEX-45)
// reads them with getRules().
const { SystemSetting, sequelize, Sequelize } = require('../models');

const KEY_PREFIX = 'notification_rules.';
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

const DEFAULT_RULES = Object.freeze({
  cooldown_days: 90,
  radius_km: Object.freeze({ normal: 25, high: 50, critical: null }),
  include_donors_without_location: true,
  default_quiet_hours: Object.freeze({ start: '22:00', end: '07:00' }),
  critical_bypass_quiet_hours: false,
  daily_push_cap: 3,
  max_pushes_per_request: 1,
  volunteer_cap_multiplier: 3,
});

const isInt = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// Validators return an error message, or null when the value is valid.
const validators = {
  cooldown_days: (v) => (isInt(v, 56, 365) ? null : 'must be an integer from 56 to 365'),
  radius_km: (v) => {
    if (!isPlainObject(v)) return 'must be an object with normal, high and critical';
    for (const k of Object.keys(v)) {
      if (!['normal', 'high', 'critical'].includes(k)) return `unknown tier "${k}"`;
    }
    for (const tier of ['normal', 'high', 'critical']) {
      if (v[tier] !== null && !isInt(v[tier], 1, 500)) {
        return `${tier} must be null (unlimited) or an integer from 1 to 500`;
      }
    }
    return null;
  },
  include_donors_without_location: (v) => (typeof v === 'boolean' ? null : 'must be a boolean'),
  default_quiet_hours: (v) => {
    if (!isPlainObject(v)) return 'must be an object with start and end';
    for (const k of Object.keys(v)) {
      if (!['start', 'end'].includes(k)) return `unknown field "${k}"`;
    }
    if (!HHMM.test(v.start) || !HHMM.test(v.end)) return 'start and end must be HH:MM (24 h)';
    if (v.start === v.end) return 'start and end must differ';
    return null;
  },
  critical_bypass_quiet_hours: (v) => (typeof v === 'boolean' ? null : 'must be a boolean'),
  daily_push_cap: (v) => (isInt(v, 1, 20) ? null : 'must be an integer from 1 to 20'),
  max_pushes_per_request: (v) => (isInt(v, 1, 5) ? null : 'must be an integer from 1 to 5'),
  volunteer_cap_multiplier: (v) => (isInt(v, 1, 10) ? null : 'must be an integer from 1 to 10'),
};

const RULE_NAMES = Object.keys(DEFAULT_RULES);
const NESTED = ['radius_km', 'default_quiet_hours'];

const clone = (o) => JSON.parse(JSON.stringify(o));

/**
 * Current rules: stored values over defaults. A stored value that fails validation
 * (for example edited by hand through the generic super-admin settings route) is
 * ignored and the default is used, so the engine never sees an invalid rule.
 */
async function getRules({ transaction } = {}) {
  const rows = await SystemSetting.findAll({
    where: { key: { [Sequelize.Op.like]: `${KEY_PREFIX}%` } },
    order: [['id', 'ASC']],
    transaction,
  });
  const rules = clone(DEFAULT_RULES);
  for (const row of rows) {
    const name = row.key.slice(KEY_PREFIX.length);
    if (!validators[name]) continue;
    let value;
    try {
      value = JSON.parse(row.value);
    } catch (e) {
      console.warn(`[notificationRules] ignoring unparsable setting ${row.key}`);
      continue;
    }
    if (validators[name](value) === null) rules[name] = value;
    else console.warn(`[notificationRules] ignoring invalid setting ${row.key}`);
  }
  return rules;
}

/**
 * Validates a partial update. Nested objects (radius_km, default_quiet_hours) may be
 * partial too; they are merged over the current value before validation.
 * Returns { errors } or { rules, changed } where `rules` is the full merged object.
 */
function mergeAndValidate(current, patch) {
  if (!isPlainObject(patch)) {
    return { errors: [{ field: '(body)', message: 'must be a JSON object' }] };
  }
  const errors = [];
  const keys = Object.keys(patch);
  if (keys.length === 0) errors.push({ field: '(body)', message: 'no rules to update' });
  for (const k of keys) {
    if (!validators[k]) errors.push({ field: k, message: 'unknown rule' });
  }
  if (errors.length) return { errors };

  const merged = clone(current);
  for (const k of keys) {
    if (NESTED.includes(k) && isPlainObject(patch[k])) {
      const unknown = Object.keys(patch[k]).find((sub) => !(sub in DEFAULT_RULES[k]));
      if (unknown) {
        errors.push({ field: `${k}.${unknown}`, message: 'unknown field' });
        continue;
      }
      merged[k] = { ...merged[k], ...patch[k] };
    } else {
      merged[k] = patch[k];
    }
    const err = validators[k](merged[k]);
    if (err) errors.push({ field: k, message: err });
  }
  if (errors.length) return { errors };

  const changed = keys.filter((k) => JSON.stringify(merged[k]) !== JSON.stringify(current[k]));
  return { rules: merged, changed };
}

/** Applies a validated partial update and returns the full rules object. */
async function updateRules(patch) {
  return sequelize.transaction(async (transaction) => {
    // Serialise concurrent admin edits (SystemSettings.key has no unique index).
    await sequelize.query("SELECT pg_advisory_xact_lock(hashtext('notification_rules'))", { transaction });
    const current = await getRules({ transaction });
    const result = mergeAndValidate(current, patch);
    if (result.errors) return result;
    for (const name of result.changed) {
      const key = KEY_PREFIX + name;
      const value = JSON.stringify(result.rules[name]);
      const row = await SystemSetting.findOne({ where: { key }, order: [['id', 'ASC']], transaction });
      if (row) await row.update({ value, type: 'json' }, { transaction });
      else await SystemSetting.create({ key, value, type: 'json' }, { transaction });
    }
    return { rules: result.rules };
  });
}

module.exports = { DEFAULT_RULES, RULE_NAMES, KEY_PREFIX, getRules, updateRules, mergeAndValidate };
