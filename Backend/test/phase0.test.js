// NEX-47 Phase 0.2/0.4/0.5 tests.
// Run: DB_DATABASE=<scratch db with schema.sql loaded> npm test
// Uses node:test + global fetch; no extra dev deps.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'x'.repeat(48);

// Capture reset links instead of sending email. Must be stubbed before the controller loads.
const userEmails = require('../src/services/mailer/userEmails');
let lastResetLink = null;
userEmails.sendPasswordResetEmail = async (_user, link) => { lastResetLink = link; };

const app = require('../src/app');
const db = require('../src/models');
const { generateToken, verifyToken, assertJwtSecret } = require('../src/services/tokenService');
const { hashResetToken } = require('../src/services/passwordPolicy');
const { redactPath } = require('../src/middlewares/requestLogger');
const { shouldRunCron, withAdvisoryLock, claimDueEmails } = require('../src/jobs/cronLock');

let server, base, admin, student, request;
const uniq = Date.now();

const call = (method, url, { token, body, headers = {} } = {}) =>
  fetch(base + url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });

before(async () => {
  // B4: schema.sql lacks the RequestResponses certificate columns; apply the repair migration.
  await require('../src/migrations/20261209000000-ensure-certificate-columns-on-request-responses')
    .up(db.sequelize.getQueryInterface());
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
  admin = await db.User.create({ name: 'Admin', email: `admin${uniq}@t.test`, phone_number: `9${String(uniq).slice(-9)}`, password_hash: 'password123', role: 'admin', permissions: { manage_requests: true } });
  student = await db.User.create({ name: 'Stu', email: `stu${uniq}@t.test`, phone_number: `8${String(uniq).slice(-9)}`, password_hash: 'password123', role: 'student', blood_group: 'O+' });
  request = await db.BloodRequest.create({ requester_id: admin.id, patient_name: 'Secret Patient', patient_id: 'P-1', bystander_number: '9999999999', reason: 'surgery', hospital_name: 'Hosp', required_blood_group: 'A+', units_required: 2, google_maps_link: 'https://maps.example/x' });
});

after(async () => {
  server.close();
  await db.sequelize.close();
});

// ---------- JWT ----------
test('JWT: secret shorter than 32 bytes is rejected', () => {
  assert.throws(() => assertJwtSecret('short'), /32 bytes/);
  assert.throws(() => assertJwtSecret(''), /32 bytes/);
  assert.throws(() => assertJwtSecret(null), /32 bytes/);
  assert.throws(() => assertJwtSecret('a'.repeat(31)), /32 bytes/);
  assert.equal(assertJwtSecret('a'.repeat(32)), 'a'.repeat(32));
});

test('JWT: algorithm pinned to HS256 (HS512 and none rejected)', () => {
  const t = generateToken({ id: 1, role: 'student' });
  assert.equal(jwt.decode(t, { complete: true }).header.alg, 'HS256');
  assert.equal(verifyToken(t).id, 1);
  const hs512 = jwt.sign({ id: 1 }, process.env.JWT_SECRET, { algorithm: 'HS512' });
  assert.throws(() => verifyToken(hs512));
  const none = jwt.sign({ id: 1 }, null, { algorithm: 'none' });
  assert.throws(() => verifyToken(none));
});

test('Startup: server exits without a 32-byte secret', () => {
  const r = spawnSync(process.execPath, [path.join(__dirname, '../src/server.js')], {
    env: { ...process.env, JWT_SECRET: 'too-short', PORT: '0' }, encoding: 'utf8', timeout: 20000,
  });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /JWT_SECRET/);
});

// ---------- HTTP hygiene ----------
test('helmet headers present', async () => {
  const res = await fetch(base.replace('/api', '/'));
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.ok(res.headers.get('content-security-policy'));
  assert.equal(res.headers.get('x-powered-by'), null);
});

test('JSON body over 100kb is rejected with 413', async () => {
  const res = await call('POST', '/auth/forgot-password', { body: { email: 'a'.repeat(200 * 1024) } });
  assert.equal(res.status, 413);
});

test('log redaction: path only, reset tokens masked', () => {
  assert.equal(redactPath('/api/auth/verify-reset-token/abc123?x=1'), '/api/auth/verify-reset-token/[redacted]');
  assert.equal(redactPath('/api/users?phone=9999999999&token=t'), '/api/users');
});

// ---------- Reset flow ----------
test('reset: token stored hashed, 8+ chars enforced, raw token works once', async () => {
  let res = await call('POST', '/auth/forgot-password', { body: { email: student.email } });
  assert.equal(res.status, 200);
  const raw = new URL(lastResetLink).searchParams.get('token');
  await student.reload();
  assert.notEqual(student.reset_token, raw);
  assert.equal(student.reset_token, hashResetToken(raw));

  res = await call('GET', `/auth/verify-reset-token/${raw}`);
  assert.equal(res.status, 200);
  res = await call('GET', `/auth/verify-reset-token/${student.reset_token}`); // the stored hash is not a valid token
  assert.equal(res.status, 400);

  res = await call('POST', '/auth/reset-password', { body: { token: raw, newPassword: 'short7!' } });
  assert.equal(res.status, 400);
  res = await call('POST', '/auth/reset-password', { body: { token: raw, newPassword: 'longenough1' } });
  assert.equal(res.status, 200);
  res = await call('POST', '/auth/reset-password', { body: { token: raw, newPassword: 'longenough2' } });
  assert.equal(res.status, 400);
  res = await call('POST', '/auth/login', { body: { email: student.email, password: 'longenough1' } });
  assert.equal(res.status, 200);
  assert.ok((await res.json()).token);
});

test('change-password and register require 8+ chars', async () => {
  const token = generateToken(student);
  let res = await call('POST', '/auth/change-password', { token, body: { newPassword: '1234567' } });
  assert.equal(res.status, 400);
  res = await call('POST', '/auth/register', { body: { name: 'N', email: `r${uniq}@t.test`, phone_number: '7000000001', password: '1234567' } });
  assert.equal(res.status, 400);
});

// ---------- B8 ----------
test('B8: public GET /requests strips patient PII; admin still sees it', async () => {
  let rows = await (await call('GET', '/requests')).json();
  const anon = rows.find((r) => r.id === request.id);
  assert.ok(anon && anon.hospital_name === 'Hosp');
  for (const f of ['patient_name', 'patient_id', 'patient_age', 'reason', 'bystander_name', 'bystander_number']) {
    assert.ok(!(f in anon), `${f} leaked`);
  }
  rows = await (await call('GET', '/requests', { token: generateToken(student) })).json();
  assert.ok(!('patient_name' in rows.find((r) => r.id === request.id)));
  rows = await (await call('GET', '/requests', { token: generateToken(admin) })).json();
  assert.equal(rows.find((r) => r.id === request.id).patient_name, 'Secret Patient');
  // Bad token still gets the public view rather than an error.
  const res = await call('GET', '/requests', { token: 'garbage' });
  assert.equal(res.status, 200);
});

// ---------- B4 / B6 / B7 ----------
test('B4: grant-certificate is persisted', async () => {
  const rr = await db.RequestResponse.create({ request_id: request.id, responder_id: student.id, status: 'new' });
  const res = await call('PATCH', `/requests/response/${rr.id}/grant-certificate`, { token: generateToken(admin) });
  assert.equal(res.status, 200);
  const [[row]] = await db.sequelize.query('SELECT certificate_status FROM "RequestResponses" WHERE id = :id', { replacements: { id: rr.id } });
  assert.equal(row.certificate_status, 'granted');
});

// B6 (backend-gap) assumed BloodRequests still had latitude/longitude, but migration
// 20260531230000 dropped them in favour of google_maps_link. The real invariant is that every
// model attribute exists in the DB, which also guards the B4 class of bug.
test('B4/B6: every RequestResponse and BloodRequest attribute exists in the DB', async () => {
  for (const model of [db.BloodRequest, db.RequestResponse]) {
    const cols = Object.keys(await db.sequelize.getQueryInterface().describeTable(model.getTableName()));
    const missing = Object.values(model.rawAttributes).map((a) => a.field).filter((f) => !cols.includes(f));
    assert.deepEqual(missing, [], `${model.name} attributes missing in DB`);
  }
  const r = await db.BloodRequest.findByPk(request.id);
  assert.equal(r.google_maps_link, 'https://maps.example/x');
});

test('B7: GET /volunteer/responses returns 200 with Requester', async () => {
  const res = await call('GET', '/volunteer/responses', { token: generateToken(admin) });
  assert.equal(res.status, 200, await res.clone().text());
  const rows = await res.json();
  const mine = rows.find((r) => r.request_id === request.id);
  assert.ok(mine, 'response row present');
  assert.equal(mine.BloodRequest.Requester.name, 'Admin');
});

// ---------- Cron ----------
test('B5: cron module imports Donation', () => {
  const src = require('node:fs').readFileSync(path.join(__dirname, '../src/jobs/cron.js'), 'utf8');
  assert.match(src, /\{[^}]*\bDonation\b[^}]*\}\s*=\s*require\('\.\.\/models'\)/);
});

test('RUN_CRON flag', () => {
  assert.equal(shouldRunCron({}), true);
  assert.equal(shouldRunCron({ RUN_CRON: 'true' }), true);
  assert.equal(shouldRunCron({ RUN_CRON: 'false' }), false);
});

test('pg_try_advisory_lock: second runner skips while first holds the lock', async () => {
  let inner;
  const outer = await withAdvisoryLock(db.sequelize, 'nex47-test', async () => {
    inner = await withAdvisoryLock(db.sequelize, 'nex47-test', async () => assert.fail('ran twice'));
  });
  assert.equal(outer, true);
  assert.equal(inner, false);
  assert.equal(await withAdvisoryLock(db.sequelize, 'nex47-test', async () => {}), true);
});

test('SKIP LOCKED claim: concurrent claimers never get the same email', async () => {
  const past = new Date(Date.now() - 60000);
  const rows = await db.EmailLog.bulkCreate(Array.from({ length: 20 }, (_, i) => ({
    recipient_email: `c${i}@t.test`, subject: 's', body_html: 'b', status: 'scheduled', scheduled_at: past,
  })));
  const ids = new Set(rows.map((r) => r.id));
  const results = await Promise.all([1, 2, 3, 4].map(() => claimDueEmails(db.sequelize, 50)));
  const claimed = results.flat().filter((id) => ids.has(id));
  assert.equal(claimed.length, 20);
  assert.equal(new Set(claimed).size, 20);
  assert.deepEqual(await claimDueEmails(db.sequelize, 50).then((r) => r.filter((id) => ids.has(id))), []);
});

// Rate limits run last because they exhaust the per-IP budget.
test('rate limits: login, register, forgot, reset, respond return 429', async () => {
  const hit = async (n, fn) => { let last; for (let i = 0; i < n; i++) last = await fn(); return last.status; };
  assert.equal(await hit(11, () => call('POST', '/auth/login', { body: {} })), 429);
  assert.equal(await hit(11, () => call('POST', '/auth/register', { body: {} })), 429);
  assert.equal(await hit(6, () => call('POST', '/auth/forgot-password', { body: {} })), 429);
  assert.equal(await hit(11, () => call('POST', '/auth/reset-password', { body: {} })), 429);
  const token = generateToken(student);
  const res429 = await hit(21, () => call('POST', '/requests/999999/respond', { token, body: {} }));
  assert.equal(res429, 429);
  const body = await (await call('POST', '/auth/login', { body: {} })).json();
  assert.ok(body.message, 'web app still gets a message field');
});
