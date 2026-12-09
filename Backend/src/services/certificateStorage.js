// Private certificate storage (security finding F1/F2).
// Files live outside any statically served directory and are only reachable
// through the authenticated, owner-checked stream in donationController.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const CERT_DIR = process.env.CERT_STORAGE_DIR
  ? path.resolve(process.env.CERT_STORAGE_DIR)
  : path.resolve(__dirname, '../../storage/certificates');

const MAX_CERT_BYTES = 5 * 1024 * 1024;

const EXT_BY_MIME = {
  'application/pdf': '.pdf',
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

/** Detect type from magic bytes. Returns a MIME type from the allowlist or null. */
function sniffMime(buf) {
  if (!buf || buf.length < 12) return null;
  if (buf.slice(0, 5).toString('latin1') === '%PDF-') return 'application/pdf';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.slice(0, 4).toString('latin1') === 'RIFF' && buf.slice(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
  return null;
}

// Each stripper returns null for a malformed file, so it is rejected rather
// than stored with its metadata intact.

// JPEG: drop APP1 (EXIF/XMP), APP13 (IPTC) and COM segments before the image data.
function stripJpeg(buf) {
  const out = [buf.slice(0, 2)];
  let i = 2;
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff) return null;
    const marker = buf[i + 1];
    if (marker === 0xff) { i += 1; continue; } // fill byte
    if (marker === 0xda) { out.push(buf.slice(i)); return Buffer.concat(out); } // start of scan
    if (marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) { out.push(buf.slice(i, i + 2)); i += 2; continue; }
    const len = buf.readUInt16BE(i + 2);
    if (len < 2 || i + 2 + len > buf.length) return null;
    const drop = marker === 0xe1 || marker === 0xed || marker === 0xfe;
    if (!drop) out.push(buf.slice(i, i + 2 + len));
    i += 2 + len;
  }
  return null; // no image data
}

// PNG: drop eXIf and textual metadata chunks.
function stripPng(buf) {
  const DROP = new Set(['eXIf', 'tEXt', 'zTXt', 'iTXt', 'tIME']);
  const out = [buf.slice(0, 8)];
  let i = 8;
  while (i + 12 <= buf.length) {
    const len = buf.readUInt32BE(i);
    const type = buf.slice(i + 4, i + 8).toString('latin1');
    const end = i + 12 + len;
    if (end > buf.length) return null;
    if (!DROP.has(type)) out.push(buf.slice(i, end));
    i = end;
    if (type === 'IEND') return Buffer.concat(out);
  }
  return null; // no IEND
}

// WebP: drop EXIF/XMP chunks, clear the VP8X flags, fix the RIFF size.
function stripWebp(buf) {
  const out = [];
  let i = 12;
  while (i + 8 <= buf.length) {
    const type = buf.slice(i, i + 4).toString('latin1');
    const len = buf.readUInt32LE(i + 4);
    const end = i + 8 + len + (len & 1);
    if (i + 8 + len > buf.length) return null;
    if (type !== 'EXIF' && type !== 'XMP ') {
      const chunk = Buffer.from(buf.slice(i, Math.min(end, buf.length)));
      if (type === 'VP8X' && chunk.length > 8) chunk[8] &= ~(0x08 | 0x04); // EXIF, XMP flags
      out.push(chunk);
    }
    i = end;
  }
  const body = Buffer.concat(out);
  const header = Buffer.alloc(12);
  header.write('RIFF', 0, 'latin1');
  header.writeUInt32LE(body.length + 4, 4);
  header.write('WEBP', 8, 'latin1');
  return Buffer.concat([header, body]);
}

function stripMetadata(buf, mime) {
  if (mime === 'image/jpeg') return stripJpeg(buf);
  if (mime === 'image/png') return stripPng(buf);
  if (mime === 'image/webp') return stripWebp(buf);
  return buf;
}

/**
 * Validate and store a certificate buffer.
 * @returns {{certificate_path, certificate_mime, certificate_sha256}}
 * @throws Error with .code = 'CERT_TOO_LARGE' | 'CERT_TYPE_NOT_ALLOWED'
 */
async function saveCertificate(buffer) {
  if (!buffer || buffer.length > MAX_CERT_BYTES) {
    const e = new Error('Certificate must be 5 MB or smaller.'); e.code = 'CERT_TOO_LARGE'; throw e;
  }
  const mime = sniffMime(buffer);
  if (!mime) {
    const e = new Error('Certificate must be a PDF, JPG, PNG or WebP file.'); e.code = 'CERT_TYPE_NOT_ALLOWED'; throw e;
  }
  const clean = stripMetadata(buffer, mime);
  if (!clean) {
    const e = new Error('Certificate file is damaged or not a valid image.'); e.code = 'CERT_TYPE_NOT_ALLOWED'; throw e;
  }
  const name = crypto.randomUUID() + EXT_BY_MIME[mime];
  await fs.promises.mkdir(CERT_DIR, { recursive: true, mode: 0o700 });
  await fs.promises.writeFile(path.join(CERT_DIR, name), clean, { mode: 0o600, flag: 'wx' });
  return {
    certificate_path: name,
    certificate_mime: mime,
    certificate_sha256: crypto.createHash('sha256').update(clean).digest('hex'),
  };
}

/** Resolve a stored name to an absolute path, refusing anything outside CERT_DIR. */
function resolveCertificate(name) {
  if (!name || name !== path.basename(name)) return null;
  return path.join(CERT_DIR, name);
}

module.exports = { CERT_DIR, MAX_CERT_BYTES, EXT_BY_MIME, sniffMime, stripMetadata, saveCertificate, resolveCertificate };
