// NEX-67 (P1.2 / P1.3a / P1.3b): device tokens, notification preferences, admin notification rules.
// Run: DB_DATABASE=<scratch db with schema.sql loaded> npm test
// Uses node:test + global fetch; no extra dev deps. The test applies (and re-applies) its own migrations.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'x'.repeat(48);

const app = require('../src/app');
const db = require('../src/models');
const { generateToken } = require('../src/services/tokenService');
const { MAX_DEVICES_PER_USER } = require('../src/controllers/deviceController');
const { DEFAULT_RULES } = require('../src/services/notificationRules');

const MIGRATIONS = [
  require('../src/migrations/20261210000001-create-device-tokens'),
  require('../src/migrations/20261210000002-create-user-notification-prefs'),
  require('../src/migrations/20261210000003-seed-notification-rules'),
];
const qi = () => db.sequelize.getQueryInterface();
const up = async () => { for (const m of MIGRATIONS) await m.up(qi(), db.Sequelize); };
const down = async () => { for (const m of [...MIGRATIONS].reverse()) await m.down(qi(), db.Sequelize); };
const tableExists = async (name) =>
  (await db.sequelize.query('SELECT to_regclass(:n) AS t', { replacements: { n: `public.${name}` }, plain: true })).t !== null;
const ruleRows = async () =>
  (await db.sequelize.query(`SELECT key FROM "SystemSettings" WHERE key LIKE 'notification_rules.%'`, { plain: false }))[0];

let server, base;
const uniq = Date.now();
const users = {};
const tokens = {};

const call = (method, url, { as, body } = {}) =>
  fetch(base + url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(as ? { Authorization: `Bearer ${tokens[as]}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

const devicesOf = (userId) =>
  db.DeviceToken.findAll({ where: { user_id: userId }, order: [['id', 'ASC']], raw: true });

before(async () => {
  // Start from a clean slate if a previous run left the tables behind.
  if (await tableExists('device_tokens')) await down();
  await up();

  let n = 0;
  const mk = async (key, role, permissions = {}) => {
    n += 1;
    users[key] = await db.User.create({
      name: key, email: `${key}${uniq}@t.test`, phone_number: `7${String(uniq + n).slice(-9)}`,
      password_hash: 'password123', role, permissions, blood_group: 'O+',
    });
    tokens[key] = generateToken(users[key]);
  };
  await mk('alice', 'student');
  await mk('bob', 'student');
  await mk('faculty', 'faculty_admin');
  await mk('volunteer', 'volunteer', { manage_requests: true });
  await mk('adminNoPerm', 'admin', { manage_users: true });
  await mk('admin', 'admin', { manage_requests: true });
  await mk('superAdmin', 'super_admin');

  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  server.close();
  await db.User.destroy({ where: { id: Object.values(users).map((u) => u.id) } });
  await db.sequelize.close();
});

// ---------------- Migrations ----------------
test('migrations: down removes tables and seeded keys; up restores them; re-running seed adds no duplicates', async () => {
  await down();
  assert.equal(await tableExists('device_tokens'), false);
  assert.equal(await tableExists('user_notification_prefs'), false);
  assert.equal((await ruleRows()).length, 0);

  await up();
  await MIGRATIONS[2].up(qi(), db.Sequelize); // seed again
  assert.equal(await tableExists('device_tokens'), true);
  assert.equal(await tableExists('user_notification_prefs'), true);
  assert.equal((await ruleRows()).length, Object.keys(DEFAULT_RULES).length);
});

test('migrations: deleting a user cascades to their devices and prefs', async () => {
  const tmp = await db.User.create({ name: 'tmp', email: `tmp${uniq}@t.test`, password_hash: 'password123', role: 'student' });
  await db.DeviceToken.create({ user_id: tmp.id, token: `tmp-${uniq}`, platform: 'android' });
  await db.UserNotificationPref.create({ user_id: tmp.id });
  await tmp.destroy();
  assert.equal(await db.DeviceToken.count({ where: { user_id: tmp.id } }), 0);
  assert.equal(await db.UserNotificationPref.count({ where: { user_id: tmp.id } }), 0);
});

// ---------------- Device tokens ----------------
test('devices: requires login', async () => {
  assert.equal((await call('POST', '/devices', { body: { token: 't', platform: 'android' } })).status, 401);
  assert.equal((await call('DELETE', '/devices', { body: { token: 't' } })).status, 401);
});

test('devices: register returns 204 and binds to the caller, ignoring any user_id in the body', async () => {
  const r = await call('POST', '/devices', {
    as: 'alice', body: { token: `alice-1-${uniq}`, platform: 'android', app_version: '1.0.0', user_id: users.bob.id },
  });
  assert.equal(r.status, 204);
  const rows = await devicesOf(users.alice.id);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].platform, 'android');
  assert.equal(rows[0].app_version, '1.0.0');
  assert.equal((await devicesOf(users.bob.id)).length, 0);
});

test('devices: re-registering the same token updates it in place (no duplicate)', async () => {
  const before = (await devicesOf(users.alice.id))[0];
  await new Promise((r) => setTimeout(r, 10));
  const r = await call('POST', '/devices', { as: 'alice', body: { token: `alice-1-${uniq}`, platform: 'android', app_version: '1.1.0' } });
  assert.equal(r.status, 204);
  const rows = await devicesOf(users.alice.id);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, before.id);
  assert.equal(rows[0].app_version, '1.1.0');
  assert.ok(new Date(rows[0].last_seen_at) > new Date(before.last_seen_at));
});

test('devices: validation errors return 400 with code and per-field errors', async () => {
  for (const body of [
    {},
    { token: '', platform: 'android' },
    { token: 'has space', platform: 'android' },
    { token: 'x'.repeat(4097), platform: 'android' },
    { token: 'ok', platform: 'windows' },
    { token: 'ok', platform: 'ios', app_version: 'v 1; drop' },
    { token: 'ok', platform: 'ios', app_version: 7 },
  ]) {
    const r = await call('POST', '/devices', { as: 'alice', body });
    assert.equal(r.status, 400, JSON.stringify(body));
    const j = await r.json();
    assert.equal(j.code, 'VALIDATION_ERROR');
    assert.ok(j.message && j.errors.length > 0);
  }
  assert.equal((await call('DELETE', '/devices', { as: 'alice', body: {} })).status, 400);
});

test('devices IDOR: Bob cannot delete Alice\'s token (204, but her row is untouched)', async () => {
  const r = await call('DELETE', '/devices', { as: 'bob', body: { token: `alice-1-${uniq}` } });
  assert.equal(r.status, 204);
  assert.equal((await devicesOf(users.alice.id)).length, 1);
});

test('devices: owner can delete their own token; deleting again is still 204', async () => {
  assert.equal((await call('DELETE', '/devices', { as: 'alice', body: { token: `alice-1-${uniq}` } })).status, 204);
  assert.equal((await devicesOf(users.alice.id)).length, 0);
  assert.equal((await call('DELETE', '/devices', { as: 'alice', body: { token: `alice-1-${uniq}` } })).status, 204);
});

test('devices: a token registered by another account on the same device is rebound to that account', async () => {
  const shared = `shared-${uniq}`;
  await call('POST', '/devices', { as: 'alice', body: { token: shared, platform: 'ios' } });
  assert.equal((await devicesOf(users.alice.id)).length, 1);
  const r = await call('POST', '/devices', { as: 'bob', body: { token: shared, platform: 'ios' } });
  assert.equal(r.status, 204);
  assert.equal((await devicesOf(users.alice.id)).length, 0);
  const bobs = await devicesOf(users.bob.id);
  assert.equal(bobs.length, 1);
  assert.equal(bobs[0].token, shared);
  assert.equal(await db.DeviceToken.count({ where: { token: shared } }), 1);
  // Alice can no longer remove it.
  await call('DELETE', '/devices', { as: 'alice', body: { token: shared } });
  assert.equal((await devicesOf(users.bob.id)).length, 1);
});

test(`devices: at most ${MAX_DEVICES_PER_USER} per user; the least recently seen are dropped`, async () => {
  const total = MAX_DEVICES_PER_USER + 2;
  for (let i = 0; i < total; i += 1) {
    const r = await call('POST', '/devices', { as: 'alice', body: { token: `cap-${i}-${uniq}`, platform: 'android' } });
    assert.equal(r.status, 204);
  }
  const rows = await devicesOf(users.alice.id);
  assert.equal(rows.length, MAX_DEVICES_PER_USER);
  const kept = rows.map((d) => d.token).sort();
  const expected = Array.from({ length: MAX_DEVICES_PER_USER }, (_, k) => `cap-${k + 2}-${uniq}`).sort();
  assert.deepEqual(kept, expected);
});

// ---------------- Notification preferences ----------------
const DEFAULT_PREFS = {
  push_enabled: true, quiet_start: '22:00', quiet_end: '07:00', tz: 'Asia/Kolkata',
  unavailable_until: null, critical_bypass_ok: true,
};

test('prefs: requires login', async () => {
  assert.equal((await call('GET', '/me/notification-preferences')).status, 401);
  assert.equal((await call('PUT', '/me/notification-preferences', { body: { push_enabled: false } })).status, 401);
});

test('prefs: GET returns defaults when nothing is saved (and does not create a row)', async () => {
  const r = await call('GET', '/me/notification-preferences', { as: 'alice' });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), DEFAULT_PREFS);
  assert.equal(await db.UserNotificationPref.count({ where: { user_id: users.alice.id } }), 0);
});

test('prefs: PUT accepts a partial update and returns the full object', async () => {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const r = await call('PUT', '/me/notification-preferences', {
    as: 'alice', body: { push_enabled: false, quiet_start: '23:30', quiet_end: '06:15', unavailable_until: today },
  });
  assert.equal(r.status, 200);
  const expected = { ...DEFAULT_PREFS, push_enabled: false, quiet_start: '23:30', quiet_end: '06:15', unavailable_until: today };
  assert.deepEqual(await r.json(), expected);
  assert.deepEqual(await (await call('GET', '/me/notification-preferences', { as: 'alice' })).json(), expected);

  const r2 = await call('PUT', '/me/notification-preferences', { as: 'alice', body: { tz: 'Europe/London', critical_bypass_ok: false } });
  assert.deepEqual(await r2.json(), { ...expected, tz: 'Europe/London', critical_bypass_ok: false });
});

test('prefs: quiet hours can be turned off with both times null', async () => {
  const r = await call('PUT', '/me/notification-preferences', { as: 'alice', body: { quiet_start: null, quiet_end: null } });
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.quiet_start, null);
  assert.equal(j.quiet_end, null);
});

test('prefs IDOR: Alice\'s changes never touch Bob, and a user_id in the body is rejected', async () => {
  assert.deepEqual(await (await call('GET', '/me/notification-preferences', { as: 'bob' })).json(), DEFAULT_PREFS);
  const r = await call('PUT', '/me/notification-preferences', { as: 'alice', body: { user_id: users.bob.id, push_enabled: false } });
  assert.equal(r.status, 400);
  assert.equal(await db.UserNotificationPref.count({ where: { user_id: users.bob.id } }), 0);
  assert.deepEqual(await (await call('GET', '/me/notification-preferences', { as: 'bob' })).json(), DEFAULT_PREFS);
});

test('prefs: server-side validation', async () => {
  const fmt = (d) => d.toISOString().slice(0, 10);
  const day = 24 * 3600 * 1000;
  const cases = [
    {},
    [],
    { push_enabled: 'yes' },
    { critical_bypass_ok: 1 },
    { tz: 'Mars/Olympus' },
    { tz: '' },
    { quiet_start: '25:00', quiet_end: '07:00' },
    { quiet_start: '7:00', quiet_end: '22:00' },
    { quiet_start: '22:00', quiet_end: '22:00' },
    { quiet_start: '22:00', quiet_end: null },
    { unavailable_until: '2026-02-30' },
    { unavailable_until: 'tomorrow' },
    { unavailable_until: fmt(new Date(Date.now() - 3 * day)) },
    { unavailable_until: fmt(new Date(Date.now() + 400 * day)) },
    { last_donation_date: '2026-01-01' },
  ];
  for (const body of cases) {
    const r = await call('PUT', '/me/notification-preferences', { as: 'bob', body });
    assert.equal(r.status, 400, JSON.stringify(body));
    const j = await r.json();
    assert.equal(j.code, 'VALIDATION_ERROR');
    assert.ok(j.message && j.errors.length > 0);
  }
  assert.equal(await db.UserNotificationPref.count({ where: { user_id: users.bob.id } }), 0);
});

// ---------------- Admin notification rules ----------------
test('rules: non-admins and admins without manage_requests get 403; no token gets 401', async () => {
  assert.equal((await call('GET', '/admin/notification-rules')).status, 401);
  for (const who of ['alice', 'faculty', 'volunteer', 'adminNoPerm']) {
    assert.equal((await call('GET', '/admin/notification-rules', { as: who })).status, 403, who);
    assert.equal((await call('PUT', '/admin/notification-rules', { as: who, body: { cooldown_days: 60 } })).status, 403, who);
  }
  const [row] = await db.SystemSetting.findAll({ where: { key: 'notification_rules.cooldown_days' } });
  assert.equal(JSON.parse(row.value), 90);
});

test('rules: admin (manage_requests) and super_admin can read the seeded defaults', async () => {
  for (const who of ['admin', 'superAdmin']) {
    const r = await call('GET', '/admin/notification-rules', { as: who });
    assert.equal(r.status, 200, who);
    assert.deepEqual(await r.json(), JSON.parse(JSON.stringify(DEFAULT_RULES)));
  }
});

test('rules: PUT merges partial (and nested partial) updates and persists them', async () => {
  const r = await call('PUT', '/admin/notification-rules', {
    as: 'admin', body: { cooldown_days: 56, radius_km: { high: 75 }, critical_bypass_quiet_hours: true },
  });
  assert.equal(r.status, 200);
  const expected = {
    ...JSON.parse(JSON.stringify(DEFAULT_RULES)),
    cooldown_days: 56, radius_km: { normal: 25, high: 75, critical: null }, critical_bypass_quiet_hours: true,
  };
  assert.deepEqual(await r.json(), expected);
  assert.deepEqual(await (await call('GET', '/admin/notification-rules', { as: 'superAdmin' })).json(), expected);
  // One row per key, still.
  assert.equal(await db.SystemSetting.count({ where: { key: 'notification_rules.radius_km' } }), 1);
});

test('rules: new default quiet hours apply to users who have not saved preferences', async () => {
  await call('PUT', '/admin/notification-rules', { as: 'superAdmin', body: { default_quiet_hours: { start: '21:00' } } });
  const j = await (await call('GET', '/me/notification-preferences', { as: 'bob' })).json();
  assert.equal(j.quiet_start, '21:00');
  assert.equal(j.quiet_end, '07:00');
  await call('PUT', '/admin/notification-rules', { as: 'superAdmin', body: { default_quiet_hours: { start: '22:00' } } });
});

test('rules: validation rejects unknown keys and out-of-range values, and changes nothing', async () => {
  const before = await (await call('GET', '/admin/notification-rules', { as: 'admin' })).json();
  for (const body of [
    {},
    [],
    { cooldown_days: 55 },
    { cooldown_days: 90.5 },
    { cooldown_days: '90' },
    { radius_km: { normal: 0 } },
    { radius_km: { extreme: 10 } },
    { radius_km: 'far' },
    { default_quiet_hours: { start: '22:00', end: '22:00' } },
    { default_quiet_hours: { start: '10pm' } },
    { critical_bypass_quiet_hours: 'true' },
    { daily_push_cap: 0 },
    { max_pushes_per_request: 6 },
    { volunteer_cap_multiplier: 11 },
    { cooldown_days: 60, sneaky_key: 1 },
  ]) {
    const r = await call('PUT', '/admin/notification-rules', { as: 'admin', body });
    assert.equal(r.status, 400, JSON.stringify(body));
    const j = await r.json();
    assert.equal(j.code, 'VALIDATION_ERROR');
    assert.ok(j.message && j.errors.length > 0);
  }
  assert.deepEqual(await (await call('GET', '/admin/notification-rules', { as: 'admin' })).json(), before);
});

test('rules: an invalid value written through the generic settings route falls back to the default', async () => {
  const r = await call('PUT', '/admin/settings/notification_rules.daily_push_cap', { as: 'superAdmin', body: { value: 'lots' } });
  assert.equal(r.status, 200);
  const j = await (await call('GET', '/admin/notification-rules', { as: 'admin' })).json();
  assert.equal(j.daily_push_cap, DEFAULT_RULES.daily_push_cap);
  // And a valid PUT repairs it.
  await call('PUT', '/admin/notification-rules', { as: 'admin', body: { daily_push_cap: 4 } });
  assert.equal((await (await call('GET', '/admin/notification-rules', { as: 'admin' })).json()).daily_push_cap, 4);
});
