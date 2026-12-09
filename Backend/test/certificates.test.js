// Run: node --test test/   (no database needed: models are stubbed in memory)
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

process.env.JWT_SECRET = 'test-secret-test-secret-test-secret-32';
process.env.CERT_STORAGE_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'certs-'));
const jwt = require('jsonwebtoken');

// ---- in-memory model stubs ----
const users = {
  1: { id: 1, role: 'student', batch_id: 10 },
  2: { id: 2, role: 'student', batch_id: 20 },
  3: { id: 3, role: 'admin' },
  4: { id: 4, role: 'faculty_admin' }, // tutor of batch 10
  5: { id: 5, role: 'faculty_admin' }, // tutor of batch 20
};
const donations = {};
let nextId = 1;
class Row { constructor(o) { Object.assign(this, o); } async save() {} toJSON() { const o = { ...this }; delete o.certificate_path; delete o.certificate_sha256; return o; } }
const models = {
  User: { findByPk: async (id) => users[id] || null },
  Batch: {
    findAll: async ({ where }) => (Array.isArray(where.id) ? where.id.map(id => ({ id }))
      : where.class_tutor_id === 4 ? [{ id: 10 }] : where.class_tutor_id === 5 ? [{ id: 20 }] : []),
  },
  Department: { findOne: async () => null },
  Donation: {
    create: async (o) => (donations[nextId] = new Row({ id: nextId++, ...o })),
    findByPk: async (id) => donations[id] || null,
    findAll: async ({ where }) => Object.values(donations).filter(d => d.user_id === where.user_id),
  },
  sequelize: {},
};
const modelsPath = require.resolve('../src/models');
require.cache[modelsPath] = { id: modelsPath, filename: modelsPath, loaded: true, exports: models };
const mailPath = require.resolve('../src/services/emailerService');
require.cache[mailPath] = { id: mailPath, filename: mailPath, loaded: true, exports: { sendTutorNewDonationEmail: async () => {} } };

const app = require('../src/app');
const { sniffMime, stripMetadata } = require('../src/services/certificateStorage');

const tok = (id) => `Bearer ${jwt.sign({ id, role: users[id].role }, process.env.JWT_SECRET)}`;
const PDF = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n');

let base, server;
test.before(async () => { server = app.listen(0); await new Promise(r => server.once('listening', r)); base = `http://127.0.0.1:${server.address().port}`; });
test.after(() => server.close());

async function upload(userId, buf, name = 'c.pdf') {
  const fd = new FormData();
  fd.append('donation_date', '2026-12-01');
  fd.append('certificate', new Blob([buf]), name);
  return fetch(`${base}/api/donations`, { method: 'POST', body: fd, headers: { Authorization: tok(userId) } });
}

test('upload stores privately and hides storage name', async () => {
  const r = await upload(1, PDF);
  assert.strictEqual(r.status, 201);
  const body = await r.json();
  assert.match(body.donation.certificate_url, /^\/api\/donations\/\d+\/certificate$/);
  assert.strictEqual(body.donation.certificate_path, undefined);
  const files = fs.readdirSync(process.env.CERT_STORAGE_DIR);
  assert.ok(files.some(f => /^[0-9a-f-]{36}\.pdf$/.test(f)));
});

test('owner can download with private no-store headers', async () => {
  const r = await fetch(`${base}/api/donations/1/certificate`, { headers: { Authorization: tok(1) } });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.headers.get('cache-control'), 'private, no-store');
  assert.strictEqual(r.headers.get('x-content-type-options'), 'nosniff');
  assert.strictEqual(r.headers.get('content-type'), 'application/pdf');
  assert.deepStrictEqual(Buffer.from(await r.arrayBuffer()), PDF);
});

test('unauthenticated request fails', async () => {
  assert.strictEqual((await fetch(`${base}/api/donations/1/certificate`)).status, 401);
});

test('other user gets the same 404 as a missing id', async () => {
  const other = await fetch(`${base}/api/donations/1/certificate`, { headers: { Authorization: tok(2) } });
  const missing = await fetch(`${base}/api/donations/999/certificate`, { headers: { Authorization: tok(2) } });
  assert.strictEqual(other.status, 404);
  assert.strictEqual(missing.status, 404);
  assert.deepStrictEqual(await other.json(), await missing.json());
});

test('reviewers: admin and the owner\'s tutor allowed, other tutor 404', async () => {
  assert.strictEqual((await fetch(`${base}/api/donations/1/certificate`, { headers: { Authorization: tok(3) } })).status, 200);
  assert.strictEqual((await fetch(`${base}/api/donations/1/certificate`, { headers: { Authorization: tok(4) } })).status, 200);
  assert.strictEqual((await fetch(`${base}/api/donations/1/certificate`, { headers: { Authorization: tok(5) } })).status, 404);
});

test('camp_entry returns 404 CERT_NOT_ISSUED', async () => {
  donations[50] = new Row({ id: 50, user_id: 1, certificate_url: 'camp_entry' });
  const r = await fetch(`${base}/api/donations/50/certificate`, { headers: { Authorization: tok(1) } });
  assert.strictEqual(r.status, 404);
  assert.strictEqual((await r.json()).code, 'CERT_NOT_ISSUED');
});

test('non-allowlisted type rejected (415)', async () => {
  const r = await upload(1, Buffer.from('<html><script>alert(1)</script></html>'), 'x.pdf');
  assert.strictEqual(r.status, 415);
  assert.strictEqual((await r.json()).code, 'CERT_TYPE_NOT_ALLOWED');
});

test('over 5 MB rejected (413)', async () => {
  const big = Buffer.concat([PDF, Buffer.alloc(5 * 1024 * 1024)]);
  const r = await upload(1, big);
  assert.strictEqual(r.status, 413);
});

test('/uploads is no longer served', async () => {
  const r = await fetch(`${base}/uploads/.gitkeep`);
  assert.notStrictEqual(r.status, 200);
});

test('JPEG EXIF (APP1) is stripped, image data kept', () => {
  const app1 = Buffer.concat([Buffer.from([0xff, 0xe1, 0x00, 0x0b]), Buffer.from('Exif\0\0GPS')]);
  const app0 = Buffer.from([0xff, 0xe0, 0x00, 0x04, 0x4a, 0x46]);
  const sos = Buffer.from([0xff, 0xda, 0x00, 0x02, 0x11, 0x22, 0xff, 0xd9]);
  const jpg = Buffer.concat([Buffer.from([0xff, 0xd8]), app1, app0, sos]);
  assert.strictEqual(sniffMime(jpg), 'image/jpeg');
  const out = stripMetadata(jpg, 'image/jpeg');
  assert.ok(!out.includes(Buffer.from('Exif')));
  assert.deepStrictEqual(out, Buffer.concat([Buffer.from([0xff, 0xd8]), app0, sos]));
});

test('PNG eXIf/tEXt chunks are stripped', () => {
  const chunk = (type, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(type, 4, 'latin1'); data.copy(b, 8); return b; };
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = chunk('IHDR', Buffer.alloc(13)), iend = chunk('IEND', Buffer.alloc(0));
  const png = Buffer.concat([sig, ihdr, chunk('eXIf', Buffer.from('GPS')), chunk('tEXt', Buffer.from('a\0b')), iend]);
  assert.deepStrictEqual(stripMetadata(png, 'image/png'), Buffer.concat([sig, ihdr, iend]));
});

test('malformed JPEG is rejected instead of stored with metadata', async () => {
  const bad = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe1, 0x00, 0x40]), Buffer.from('Exif\0\0GPS-truncated')]);
  assert.strictEqual(stripMetadata(bad, 'image/jpeg'), null);
  const r = await upload(1, bad, 'x.jpg');
  assert.strictEqual(r.status, 415);
});

test('list endpoint returns API paths, never storage names', async () => {
  const r = await fetch(`${base}/api/donations/me`, { headers: { Authorization: tok(1) } });
  const list = await r.json();
  assert.ok(list.length > 0);
  for (const d of list) {
    assert.strictEqual(d.certificate_path, undefined);
    assert.ok(d.certificate_url === 'camp_entry' || /^\/api\/donations\/\d+\/certificate$/.test(d.certificate_url));
  }
});

test('legacy row whose file was lost returns plain 404, not CERT_NOT_ISSUED', async () => {
  donations[51] = new Row({ id: 51, user_id: 1, certificate_url: '/api/donations/51/certificate', certificate_path: null });
  const r = await fetch(`${base}/api/donations/51/certificate`, { headers: { Authorization: tok(1) } });
  assert.strictEqual(r.status, 404);
  assert.strictEqual((await r.json()).code, 'NOT_FOUND');
});

test('legacy unknown type is served as attachment', async () => {
  const name = '00000000-0000-4000-8000-000000000000.bin';
  fs.writeFileSync(path.join(process.env.CERT_STORAGE_DIR, name), 'legacy');
  donations[52] = new Row({ id: 52, user_id: 1, certificate_url: '/api/donations/52/certificate', certificate_path: name, certificate_mime: 'application/octet-stream' });
  const r = await fetch(`${base}/api/donations/52/certificate`, { headers: { Authorization: tok(1) } });
  assert.strictEqual(r.status, 200);
  assert.match(r.headers.get('content-disposition'), /^attachment;/);
});
