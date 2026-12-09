import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, DataTable, EmptyState, ErrorState, Button, StatusBadge } from '../../components/ui';
import styles from './PendingReminders.module.css';

const PendingReminders = () => {
  const toast = useToast();
  const confirm = useConfirm();
  const [reminders, setReminders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState(null);

  const fetchReminders = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await api.get('/admin/pending-reminders');
      setReminders(res.data);
    } catch (err) {
      console.error('Fetch Error:', err);
      setError(err.response?.data?.message || 'Failed to fetch pending reminders.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchReminders(); }, [fetchReminders]);

  const handleSendReminders = async () => {
    if (reminders.length === 0) {
      toast.info('There are no pending reminders to send.', 'No reminders');
      return;
    }
    const confirmed = await confirm({
      title: 'Send reminders?',
      message: `Email ${reminders.length} faculty admin${reminders.length === 1 ? '' : 's'} about their pending certificates? Emails cannot be recalled once sent.`,
      confirmText: `Send ${reminders.length} email${reminders.length === 1 ? '' : 's'}`,
      type: 'primary',
    });
    if (!confirmed) return;
    try {
      setIsSending(true);
      const res = await api.post('/admin/pending-reminders/send', { reminders });
      toast.success(res.data.message, 'Reminders sent');
      fetchReminders();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message, 'Sending failed');
    } finally {
      setIsSending(false);
    }
  };

  const rows = useMemo(() => reminders.map(r => ({
    ...r,
    name: r.facultyDetails?.name || '',
    email: r.facultyDetails?.email || '',
    deptBatch: `${r.departmentName} - ${r.batchName}`,
    pendingCount: r.pendingDonations.length,
  })), [reminders]);

  const columns = [
    { key: 'name', header: 'Faculty admin', render: r => (<div><strong>{r.name}</strong><div className={styles.sub}>{r.email}</div></div>) },
    { key: 'deptBatch', header: 'Department / batch' },
    { key: 'pendingCount', header: 'Pending approvals', render: r => <StatusBadge status="pending" label={`${r.pendingCount} pending`} /> },
  ];

  return (
    <div className={styles.page}>
      <PageHeader
        title="Pending certificate reminders"
        description="Faculty admins with donation certificates still awaiting approval."
        actions={
          <Button onClick={handleSendReminders} loading={isSending} disabled={reminders.length === 0}>
            <Mail size={18} aria-hidden="true" />Send reminders to all
          </Button>
        }
      />
      {error && <ErrorState message={error} onRetry={fetchReminders} />}
      <DataTable
        caption="Pending certificate reminders"
        columns={columns}
        rows={rows}
        rowKey="facultyId"
        loading={isLoading}
        searchKeys={['name', 'email', 'deptBatch']}
        pageSize={10}
        empty={<EmptyState icon={CheckCircle} title="All caught up">There are no pending donation certificates waiting for faculty approval.</EmptyState>}
      />
    </div>
  );
};

export default PendingReminders;
