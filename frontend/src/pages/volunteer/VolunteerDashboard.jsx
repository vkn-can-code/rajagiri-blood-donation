// src/pages/volunteer/VolunteerDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { UserCheck } from 'lucide-react';
import { getNewResponses, markResponseAsContacted } from '../../services/volunteerService';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, DataTable, EmptyState, ErrorState, Button } from '../../components/ui';
import styles from './VolunteerDashboard.module.css';

const VolunteerDashboard = () => {
  const toast = useToast();
  const confirm = useConfirm();
  const [responses, setResponses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const fetchResponses = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setResponses(await getNewResponses());
    } catch (err) {
      setError(err.toString());
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchResponses(); }, [fetchResponses]);

  const handleContacted = async (responseId) => {
    const ok = await confirm({
      title: 'Mark as contacted?',
      message: 'Mark this donor as contacted?',
      confirmText: 'Mark contacted',
      type: 'primary',
    });
    if (!ok) return;
    setBusyId(responseId);
    try {
      const result = await markResponseAsContacted(responseId);
      toast.success(result.message || 'Marked as contacted.');
      fetchResponses();
    } catch (err) {
      toast.error(err.toString());
    } finally {
      setBusyId(null);
    }
  };

  const rows = responses.map(r => ({
    ...r,
    responder: r.User?.name || '',
    email: r.User?.email || '',
    patient: r.BloodRequest?.patient_name || '',
    hospital: r.BloodRequest?.hospital_name || '',
    contact: r.BloodRequest?.User ? `${r.BloodRequest.User.name} (${r.BloodRequest.User.phone_number})` : '',
  }));

  const columns = [
    { key: 'responder', header: 'Responder' },
    { key: 'email', header: 'Responder email' },
    { key: 'patient', header: 'Request (patient)' },
    { key: 'hospital', header: 'Request (hospital)' },
    { key: 'contact', header: 'Admin contact' },
    { key: 'action', header: 'Action', render: r => (
      <Button size="sm" loading={busyId === r.id} onClick={() => handleContacted(r.id)}>Mark as contacted</Button>
    ) },
  ];

  return (
    <div className={styles.pageContainer}>
      <PageHeader title="New donor responses" description="Follow up with users who have responded to urgent requests." />
      {error && <ErrorState message={error} onRetry={fetchResponses} />}
      <DataTable
        caption="New donor responses"
        columns={columns}
        rows={rows}
        loading={isLoading}
        searchKeys={['responder', 'email', 'patient', 'hospital']}
        empty={<EmptyState icon={UserCheck} title="No new responses">New donor responses will appear here.</EmptyState>}
      />
    </div>
  );
};

export default VolunteerDashboard;
