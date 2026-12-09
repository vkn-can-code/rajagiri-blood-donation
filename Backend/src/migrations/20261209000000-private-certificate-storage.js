'use strict';
// F1: move certificates out of public/uploads into private storage with UUID
// names. Idempotent and crash-safe; each legacy row goes through:
//   1. copy file to CERT_DIR, record certificate_path (url still /uploads/...)
//   2. delete the public copy
//   3. point certificate_url at the authenticated API path
// A re-run picks up any row still on /uploads/: rows with a path only redo
// steps 2-3, so a crash never loses a file or leaves a public copy behind.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { CERT_DIR, sniffMime, EXT_BY_MIME } = require('../services/certificateStorage');

const PUBLIC_UPLOADS = process.env.LEGACY_UPLOADS_DIR
  ? path.resolve(process.env.LEGACY_UPLOADS_DIR)
  : path.resolve(__dirname, '../../public/uploads');

module.exports = {
  async up(queryInterface, Sequelize) {
    const cols = await queryInterface.describeTable('Donations');
    if (!cols.certificate_path) await queryInterface.addColumn('Donations', 'certificate_path', { type: Sequelize.STRING, allowNull: true });
    if (!cols.certificate_mime) await queryInterface.addColumn('Donations', 'certificate_mime', { type: Sequelize.STRING, allowNull: true });
    if (!cols.certificate_sha256) await queryInterface.addColumn('Donations', 'certificate_sha256', { type: Sequelize.STRING(64), allowNull: true });

    fs.mkdirSync(CERT_DIR, { recursive: true, mode: 0o700 });
    const q = (sql, replacements) => queryInterface.sequelize.query(sql, { replacements });

    const [rows] = await q(
      `SELECT id, certificate_url, certificate_path FROM "Donations" WHERE certificate_url LIKE '/uploads/%'`
    );
    let moved = 0, missing = 0, resumed = 0;
    for (const row of rows) {
      const src = path.join(PUBLIC_UPLOADS, path.basename(row.certificate_url));
      const apiUrl = `/api/donations/${row.id}/certificate`;

      if (row.certificate_path) {
        resumed++; // step 1 done in an earlier run
      } else if (fs.existsSync(src)) {
        const buf = fs.readFileSync(src);
        // Legacy uploads had no type check; unknown types are served as octet-stream.
        const mime = sniffMime(buf) || 'application/octet-stream';
        const dest = crypto.randomUUID() + (EXT_BY_MIME[mime] || '.bin');
        fs.writeFileSync(path.join(CERT_DIR, dest), buf, { mode: 0o600, flag: 'wx' });
        const sha = crypto.createHash('sha256').update(buf).digest('hex');
        await q(
          `UPDATE "Donations" SET certificate_path = :dest, certificate_mime = :mime, certificate_sha256 = :sha WHERE id = :id`,
          { dest, mime, sha, id: row.id }
        );
        moved++;
      } else {
        missing++; // file already lost; endpoint returns 404 NOT_FOUND
        console.warn(`[cert-migration] donation ${row.id}: file missing (${path.basename(src)})`);
      }

      if (fs.existsSync(src)) fs.unlinkSync(src);
      await q(`UPDATE "Donations" SET certificate_url = :apiUrl WHERE id = :id`, { apiUrl, id: row.id });
    }
    console.log(`[cert-migration] moved=${moved} resumed=${resumed} missing=${missing}`);
  },

  // Data move is one-way on purpose: we never re-publish certificates.
  async down(queryInterface) {
    const cols = await queryInterface.describeTable('Donations');
    const [n] = await queryInterface.sequelize.query(`SELECT count(*)::int AS c FROM "Donations" WHERE certificate_path IS NOT NULL`);
    if (n[0].c > 0) throw new Error('Refusing to drop certificate_path: certificates are stored privately. Restore from backup instead.');
    if (cols.certificate_sha256) await queryInterface.removeColumn('Donations', 'certificate_sha256');
    if (cols.certificate_mime) await queryInterface.removeColumn('Donations', 'certificate_mime');
    if (cols.certificate_path) await queryInterface.removeColumn('Donations', 'certificate_path');
  },
};
