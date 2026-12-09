import { useCallback } from 'react';
import { useAuth } from './useAuth';
import { openCertificate } from '../utils/certificates';
import { showError } from '../utils/swalUtils';

/** Returns a click handler (url, donationId) that handles 401 (re-login) and 404. */
export default function useCertificateDownload() {
  const { logout } = useAuth();
  return useCallback(async (url, donationId) => {
    try {
      await openCertificate(url, donationId);
    } catch (err) {
      if (err.status === 401) { logout(); return; }
      showError(err.message);
    }
  }, [logout]);
}
