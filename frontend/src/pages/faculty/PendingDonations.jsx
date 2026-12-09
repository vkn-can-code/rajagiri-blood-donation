// src/pages/faculty/PendingDonations.jsx
import React, { useState, useEffect, useCallback } from 'react';
import api, { BASE_URL } from '../../services/api';
import { getPendingDonations, approveDonation } from '../../services/facultyService';
import styles from './PendingDonations.module.css';
import { FileText, Check, X, ClipboardCheck, MessageSquare } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, DataTable, EmptyState, ErrorState, Button, Modal, Field, formatDate } from '../../components/ui';

const PendingDonations = () => {
  const toast = useToast();
  const confirm = useConfirm();
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [rejecting, setRejecting] = useState(null);
  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchPending = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getPendingDonations();
      setDonations(data);
    } catch (err) {
      console.error('Fetch pending error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to load donations.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchPending(); }, [fetchPending]);

  const handleApprove = async (donationId) => {
    const ok = await confirm({
      title: 'Approve donation?',
      message: 'Are you sure you want to approve this donation?',
      confirmText: 'Approve',
    });
    if (!ok) return;
    setBusyId(donationId);
    try {
      const result = await approveDonation(donationId);
      toast.success(result.message || 'Donation approved.');
      fetchPending();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Could not approve donation.');
    } finally {
      setBusyId(null);
    }
  };

  const openReject = (donation) => { setRejecting(donation); setReason(''); setReasonError(''); };
  const closeReject = useCallback(() => setRejecting(null), []);

  const submitReject = async (e) => {
    e.preventDefault();
    if (reason.trim() === '') {
      setReasonError('Enter a reason so the student knows what to fix (for example: image unclear, wrong date).');
      return;
    }
    setSubmitting(true);
    try {
      const response = await api.post(`/faculty_admin/donations/${rejecting.id}/reject`, { reason });
      toast.success(response.data.message || 'Donation rejected.');
      setRejecting(null);
      fetchPending();
    } catch (err) {
      setReasonError(err.response?.data?.message || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      key: 'student', header: 'Student',
      render: (d) => (
        <div>
          <strong>{d.User ? d.User.name : 'Unknown User'}</strong>
          <div className={styles.sub}>{d.User ? d.User.email : '-'}</div>
        </div>
      ),
    },
    { key: 'donation_date', header: 'Donation date', render: (d) => formatDate(d.donation_date) },
    {
      key: 'description', header: 'Student note',
      render: (d) => d.description
        ? <span className={styles.noteText}><MessageSquare size={14} aria-hidden="true" /> “{d.description}”</span>
        : <span className={styles.sub}>—</span>,
    },
    {
      key: 'certificate_url', header: 'Certificate',
      render: (d) => (
        <a href={`${BASE_URL}${d.certificate_url}`} target="_blank" rel="noopener noreferrer" className={styles.certificateLink}>
          <FileText size={16} aria-hidden="true" /> View proof<span className="sr-only"> (opens in new tab)</span>
        </a>
      ),
    },
  ];
  // search over nested user fields too
  const rows = donations.map(d => ({ ...d, student: `${d.User?.name || ''} ${d.User?.email || ''}` }));

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Pending approvals"
        description="Review student donation certificates. Verify details before approving."
      />
      {error && <ErrorState message={error} onRetry={fetchPending} />}
      {!error && (
        <DataTable
          caption="Pending donations"
          columns={columns}
          rows={rows}
          loading={isLoading}
          searchKeys={['student', 'description']}
          empty={<EmptyState icon={ClipboardCheck} title="All caught up">There are no donation certificates waiting for review.</EmptyState>}
          actions={(d) => (
            <div className={styles.actions}>
              <Button size="sm" loading={busyId === d.id} onClick={() => handleApprove(d.id)}>
                <Check size={16} aria-hidden="true" /> Approve
              </Button>
              <Button size="sm" variant="danger" onClick={() => openReject(d)}>
                <X size={16} aria-hidden="true" /> Reject
              </Button>
            </div>
          )}
        />
      )}

      {rejecting && (
        <Modal
          title="Reject donation"
          onClose={closeReject}
          footer={(
            <>
              <Button variant="secondary" onClick={closeReject}>Cancel</Button>
              <Button variant="danger" type="submit" form="reject-form" loading={submitting}>Reject donation</Button>
            </>
          )}
        >
          <form id="reject-form" onSubmit={submitReject} noValidate>
            <p className={styles.sub}>
              Rejecting {rejecting.User?.name || 'this student'}’s certificate dated {formatDate(rejecting.donation_date)}.
            </p>
            <Field
              as="textarea"
              rows={4}
              label="Reason for rejection"
              required
              data-autofocus
              hint="The student will see this reason."
              value={reason}
              error={reasonError}
              onChange={(e) => { setReason(e.target.value); if (reasonError) setReasonError(''); }}
            />
          </form>
        </Modal>
      )}
    </div>
  );
};

export default PendingDonations;
