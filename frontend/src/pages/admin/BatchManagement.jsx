import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Plus, Trash2, Users } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, DataTable, EmptyState, ErrorState, Button, Modal, Field } from '../../components/ui';
import styles from './BatchManagement.module.css';

const BatchManagement = () => {
  const [batches, setBatches] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assigningId, setAssigningId] = useState(null);
  const [savedId, setSavedId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [batchName, setBatchName] = useState('');
  const [selectedDept, setSelectedDept] = useState('');

  const toast = useToast();
  const confirm = useConfirm();

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [batchRes, deptRes, userRes] = await Promise.all([
        api.get('/admin/batches'),
        api.get('/admin/departments'),
        api.get('/admin/users'),
      ]);
      setBatches(batchRes.data);
      setDepartments(deptRes.data);
      setFacultyList(userRes.data.filter(u => u.role === 'faculty' || u.role === 'faculty_admin'));
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to load batches.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleCreateBatch = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post('/admin/batches', { batch_name: batchName, department_id: selectedDept });
      toast.success('Batch created.');
      setBatchName('');
      setSelectedDept('');
      setCreating(false);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create batch.');
    } finally { setBusy(false); }
  };

  const handleDelete = async (batch) => {
    const isConfirmed = await confirm({
      title: 'Delete batch?',
      message: `Delete batch ${batch.batch_name}? This cannot be undone.`,
      confirmText: 'Delete batch',
      type: 'danger',
    });
    if (!isConfirmed) return;
    try {
      await api.delete(`/admin/batches/${batch.id}`);
      toast.success(`Batch ${batch.batch_name} deleted.`);
      loadData();
    } catch (err) {
      toast.error('Failed to delete: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleAssignTutor = async (batchId, facultyId) => {
    setAssigningId(batchId);
    setSavedId(null);
    try {
      const res = await api.put(`/admin/batches/${batchId}/assign-tutor`, { facultyId: facultyId || null });
      toast.success(res.data.message || 'Class tutor updated.');
      setSavedId(batchId);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to assign tutor.');
    } finally {
      setAssigningId(null);
    }
  };

  const rows = useMemo(() => batches.map(b => ({
    ...b, dept: b.Department?.name || '—', studentCount: b.Students ? b.Students.length : 0,
  })), [batches]);

  const columns = [
    { key: 'batch_name', header: 'Batch' },
    { key: 'dept', header: 'Department' },
    {
      key: 'class_tutor_id', header: 'Class tutor',
      render: b => (
        <div className={styles.tutor}>
          <select
            key={b.class_tutor_id}
            aria-label={`Class tutor for ${b.batch_name}`}
            defaultValue={b.class_tutor_id || ''}
            onChange={e => handleAssignTutor(b.id, e.target.value || null)}
            disabled={assigningId === b.id}
          >
            <option value="">Unassigned</option>
            {facultyList.map(f => <option key={f.id} value={f.id}>{f.name} ({f.role.replace(/_/g, ' ')})</option>)}
          </select>
          <span className={styles.status} role="status">
            {assigningId === b.id ? 'Saving…' : savedId === b.id ? 'Saved' : ''}
          </span>
        </div>
      ),
    },
    { key: 'studentCount', header: 'Students' },
  ];

  return (
    <div className={styles.page}>
      <PageHeader
        title="Batch management"
        description="Organise students into batches and assign class tutors."
        actions={<Button onClick={() => setCreating(true)}><Plus size={18} aria-hidden="true" />New batch</Button>}
      />
      {error && <ErrorState message={error} onRetry={loadData} />}

      <DataTable
        caption="Batches"
        columns={columns}
        rows={rows}
        loading={loading}
        searchKeys={['batch_name', 'dept']}
        pageSize={10}
        actions={b => (
          <Button size="sm" variant="danger" aria-label={`Delete batch ${b.batch_name}`} onClick={() => handleDelete(b)}>
            <Trash2 size={16} aria-hidden="true" />Delete
          </Button>
        )}
        empty={<EmptyState icon={Users} title="No batches yet" action={<Button onClick={() => setCreating(true)}>Create the first batch</Button>}>Batches group students by department and year.</EmptyState>}
      />

      {creating && (
        <Modal title="Create batch" onClose={() => setCreating(false)}
          footer={<>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button type="submit" form="batch-create" loading={busy}>Create batch</Button>
          </>}>
          <form id="batch-create" onSubmit={handleCreateBatch}>
            <Field label="Batch name" required data-autofocus placeholder="e.g. CS 2024" value={batchName} onChange={e => setBatchName(e.target.value)} />
            <Field as="select" label="Department" value={selectedDept} onChange={e => setSelectedDept(e.target.value)}>
              <option value="">Select department</option>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </Field>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default BatchManagement;
