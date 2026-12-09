import api from '../services/api';

export const hasCertificate = (url) => !!url && url !== 'camp_entry';

const EXT_BY_MIME = {
  'application/pdf': '.pdf',
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
};

const parseFilename = (header) => {
  const m = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(header || '');
  return m ? decodeURIComponent(m[1]) : null;
};

/**
 * Fetches a certificate through the authenticated axios client and opens it in
 * a new tab (images/PDF) or downloads it. Throws an Error with `.status` on failure.
 */
export async function openCertificate(certificateUrl, donationId) {
  // certificate_url is "/api/donations/:id/certificate"; api baseURL already ends in /api.
  const path = certificateUrl.replace(/^\/api(?=\/)/, '');
  let res;
  try {
    res = await api.get(path, { responseType: 'blob' });
  } catch (err) {
    const e = new Error(err.response?.status === 404 ? 'Certificate not available' : 'Could not load certificate');
    e.status = err.response?.status;
    throw e;
  }
  const blob = res.data;
  const url = URL.createObjectURL(blob);
  const disposition = res.headers?.['content-disposition'];
  // Content-Disposition is only readable cross-origin if the server exposes it; fall back otherwise.
  const filename = parseFilename(disposition)
    || `certificate-${donationId ?? ''}${EXT_BY_MIME[blob.type] || ''}`;
  const viewable = !!EXT_BY_MIME[blob.type] && !/^attachment/i.test(disposition || '');
  if (viewable) {
    // Don't pass 'noopener': it makes window.open always return null.
    const w = window.open(url, '_blank');
    if (w) {
      w.opener = null;
    } else {
      // Popup blocked: fall back to download.
      triggerDownload(url, filename);
    }
  } else {
    triggerDownload(url, filename);
  }
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
