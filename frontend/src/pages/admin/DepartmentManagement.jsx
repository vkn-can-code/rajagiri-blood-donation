import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Building2, Plus } from 'lucide-react';
import { getAllUsers } from '../../services/adminService';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, DataTable, EmptyState, ErrorState, Button, Modal, Field } from '../../components/ui';
import styles from './DepartmentManagement.module.css';

const DepartmentManagement = () => {
  const toast = useToast();
  const confirm = useConfirm();
  const [departments, setDepartments] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [deptName, setDeptName] = useState('');
  const [headFaculty, setHeadFaculty] = useState('');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [deptRes, usersRes] = await Promise.all([api.get('/admin/departments'), getAllUsers()]);
      setDepartments(deptRes.data);
      setFacultyList(usersRes.filter(u => u.role === 'faculty_admin'));
    } catch (err) {
      console.error('Failed to load departments/faculty', err);
      setError(err.response?.data?.message || err.message || 'Failed to load departments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post('/admin/departments', { name: deptName, head_faculty_id: headFaculty || null });
      toast.success('Department created.');
      setDeptName('');
      setHeadFaculty('');
      setCreating(false);
      loadData();
    } catch (err) {
      console.error(err);
      toast.error('Failed to create department.', 'Submission failed');
    } finally { setBusy(false); }
  };

  const handleAssignHead = async (dept, facultyId) => {
    const selected = facultyList.find(f => String(f.id) === String(facultyId));
    const ok = await confirm({
      title: 'Change department head?',
      message: `Assign ${selected?.name} as head of ${dept.name}? The current head will be replaced.`,
      confirmText: 'Assign head',
      type: 'primary',
    });
    if (!ok) return;
    try {
      await api.put(`/admin/departments/${dept.id}/assign-faculty`, { facultyId });
      toast.success(`${selected?.name} is now head of ${dept.name}.`);
      loadData();
    } catch (err) {
      toast.error('Failed to update department head.', 'Update failed');
    }
  };

  const rows = useMemo(() => departments.map(d => ({
    ...d, head: d.HeadFaculty?.name || '', batchCount: d.Batches ? d.Batches.length : 0,
  })), [departments]);

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'head', header: 'Department incharge', render: d => d.head || <span className={styles.unassigned}>Unassigned</span> },
    { key: 'batchCount', header: 'Batches' },
  ];

  const openCreate = () => setCreating(true);

  return (
    <div className={styles.page}>
      <PageHeader
        title="Department management"
        description="Create departments and choose who heads each one."
        actions={<Button onClick={openCreate}><Plus size={18} aria-hidden="true" />New department</Button>}
      />
      {error && <ErrorState message={error} onRetry={loadData} />}

      <DataTable
        caption="Departments"
        columns={columns}
        rows={rows}
        loading={loading}
        searchKeys={['name', 'head']}
        pageSize={10}
        actions={d => (
          <div className={styles.assign}>
            <label htmlFor={`head-${d.id}`} className="sr-only">Change head of {d.name}</label>
            <select id={`head-${d.id}`} value="" onChange={e => e.target.value && handleAssignHead(d, e.target.value)}>
              <option value="">Change head…</option>
              {facultyList.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
        )}
        empty={<EmptyState icon={Building2} title="No departments yet" action={<Button onClick={openCreate}>Create the first department</Button>}>Departments contain batches and have a faculty head.</EmptyState>}
      />

      {creating && (
        <Modal title="Create department" onClose={() => setCreating(false)}
          footer={<>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button type="submit" form="dept-create" loading={busy}>Create department</Button>
          </>}>
          <form id="dept-create" onSubmit={handleCreate}>
            <Field label="Department name" required data-autofocus placeholder="e.g. Computer Science" value={deptName} onChange={e => setDeptName(e.target.value)} />
            <Field as="select" label="Department incharge (faculty)" value={headFaculty} onChange={e => setHeadFaculty(e.target.value)}>
              <option value="">Select faculty</option>
              {facultyList.map(f => <option key={f.id} value={f.id}>{f.name} ({f.email})</option>)}
            </Field>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default DepartmentManagement;
