import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllUsers, getAllBatches, createUser, deleteUser } from '../../services/adminService';
import api from '../../services/api';
import { BarChart3, Pencil, Trash2, Upload, UserPlus } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, DataTable, EmptyState, ErrorState, Button, Modal, Field, StatusBadge, roleLabel } from '../../components/ui';
import styles from './UserManagement.module.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const ROLES = [
  { label: 'Student', value: 'student' },
  { label: 'Faculty', value: 'faculty' },
  { label: 'Faculty Admin', value: 'faculty_admin' },
  { label: 'Admin', value: 'admin' },
];
const EMAIL_PATTERN = '.*@(rajagiri\\.edu|gmail\\.com)$';
const EMAIL_HINT = 'Use an @rajagiri.edu address (@gmail.com is for Admins only).';
const EMPTY_NEW = { name: '', email: '', phone: '', password: '', role: 'student', batchId: '', bloodGroup: '' };

const emailError = (email, role) => {
  const e = email.toLowerCase();
  if (e.endsWith('@gmail.com') && role !== 'admin') return 'Only Admins can use @gmail.com.';
  if (!e.endsWith('@rajagiri.edu') && !e.endsWith('@gmail.com')) return 'Email must end with @rajagiri.edu (or @gmail.com for Admins).';
  return '';
};

const Select = ({ label, value, onChange, options, placeholder, ...rest }) => (
  <Field as="select" label={label} value={value} onChange={e => onChange(e.target.value)} {...rest}>
    {placeholder !== undefined && <option value="">{placeholder}</option>}
    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
  </Field>
);

const deptInfo = (user) => {
  if (user.role === 'faculty_admin' && user.HeadedDepartments?.length) return user.HeadedDepartments.map(d => d.name).join(', ');
  if (user.role === 'student' && user.StudentBatch) return `${user.StudentBatch.Department?.name || 'No Dept'} - ${user.StudentBatch.batch_name}`;
  if (user.role === 'faculty' && user.HeadedDepartments?.length) return user.HeadedDepartments.map(d => `Head of ${d.name}`).join(', ');
  return '—';
};

const UserManagement = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const [users, setUsers] = useState([]);
  const [batchesList, setBatchesList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roleFilter, setRoleFilter] = useState('');

  const [dialog, setDialog] = useState(null); // 'create' | 'import' | 'edit'
  const [busy, setBusy] = useState(false);
  const [newUser, setNewUser] = useState(EMPTY_NEW);
  const [importFile, setImportFile] = useState(null);
  const [importRole, setImportRole] = useState('student');
  const [importBatch, setImportBatch] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [formError, setFormError] = useState('');

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [u, b] = await Promise.all([getAllUsers(), getAllBatches()]);
      setUsers(u);
      setBatchesList(b);
    } catch (err) {
      console.error('Fetch Error:', err);
      setError(err.message || 'Failed to load users.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const close = useCallback(() => { setDialog(null); setFormError(''); }, []);
  const batchOptions = batchesList.map(b => ({ label: b.batch_name, value: b.id }));
  const setN = (k) => (v) => setNewUser(p => ({ ...p, [k]: v }));
  const setE = (k) => (v) => setEditForm(p => ({ ...p, [k]: v }));

  const handleManualCreate = async (e) => {
    e.preventDefault();
    const err = emailError(newUser.email, newUser.role);
    if (err) { setFormError(err); return; }
    setBusy(true);
    try {
      const res = await createUser({
        name: newUser.name, email: newUser.email, phone_number: newUser.phone, password: newUser.password,
        role: newUser.role, blood_group: newUser.bloodGroup, batch_id: newUser.batchId,
      });
      toast.success(res.message || 'User created.');
      setNewUser(EMPTY_NEW);
      close();
      fetchData();
    } catch (er) {
      toast.error(er.message, 'Creation failed');
    } finally { setBusy(false); }
  };

  const handleBulkImport = async (e) => {
    e.preventDefault();
    if (!importFile) { setFormError('Select a CSV file to import.'); return; }
    const formData = new FormData();
    formData.append('file', importFile);
    formData.append('defaultRole', importRole);
    if (importBatch) formData.append('defaultBatchId', importBatch);
    setBusy(true);
    try {
      const res = await api.post('/admin/users/import', formData);
      toast.success(res.data.message, 'Import successful');
      setImportFile(null);
      close();
      fetchData();
    } catch (er) {
      toast.error(er.response?.data?.message || er.message, 'Import failed');
    } finally { setBusy(false); }
  };

  const handleDelete = async (user) => {
    const ok = await confirm({
      title: 'Delete user?',
      message: `Delete ${user.name} (${user.email})? This cannot be undone.`,
      confirmText: 'Delete user',
      type: 'danger',
    });
    if (!ok) return;
    try {
      await deleteUser(user.id);
      toast.success(`${user.name} was deleted.`);
      fetchData();
    } catch (er) {
      toast.error(er.message, 'Delete failed');
    }
  };

  const handleEditClick = (user) => {
    setEditingUser(user.id);
    setEditForm({ ...user, password: '', batch_id: user.batch_id || user.StudentBatch?.id || '' });
    setFormError('');
    setDialog('edit');
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    const err = emailError(editForm.email, editForm.role);
    if (err) { setFormError(err); return; }
    setBusy(true);
    try {
      await api.put(`/admin/users/${editingUser}`, editForm);
      toast.success('User details updated.');
      close();
      fetchData();
    } catch (er) {
      toast.error(er.response?.data?.message || er.message, 'Update failed');
    } finally { setBusy(false); }
  };

  const rows = useMemo(() => users
    .filter(u => !roleFilter || u.role === roleFilter)
    .map(u => ({ ...u, dept: deptInfo(u) })), [users, roleFilter]);

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email', render: r => <span className={styles.wrapText}>{r.email}</span> },
    { key: 'phone_number', header: 'Phone' },
    { key: 'role', header: 'Role', render: r => <StatusBadge status="neutral" label={roleLabel(r.role)} /> },
    { key: 'blood_group', header: 'Blood group' },
    { key: 'dept', header: 'Department / batch' },
  ];

  const actions = (u) => (
    <div className={styles.actions}>
      <Button size="sm" variant="secondary" aria-label={`View analytics for ${u.name}`} onClick={() => navigate(`/admin/users/${u.id}/analytics`)}><BarChart3 size={16} aria-hidden="true" />Analytics</Button>
      <Button size="sm" variant="secondary" aria-label={`Edit ${u.name}`} onClick={() => handleEditClick(u)}><Pencil size={16} aria-hidden="true" />Edit</Button>
      <Button size="sm" variant="danger" aria-label={`Delete ${u.name}`} onClick={() => handleDelete(u)}><Trash2 size={16} aria-hidden="true" />Delete</Button>
    </div>
  );

  return (
    <div className={styles.page}>
      <PageHeader
        title="User management"
        description="Create, import, edit and remove donor and staff accounts."
        actions={<>
          <Button variant="secondary" onClick={() => { setFormError(''); setDialog('import'); }}><Upload size={18} aria-hidden="true" />Import CSV</Button>
          <Button onClick={() => { setFormError(''); setDialog('create'); }}><UserPlus size={18} aria-hidden="true" />Add user</Button>
        </>}
      />
      {error && <ErrorState message={error} onRetry={fetchData} />}

      <DataTable
        caption="All users"
        columns={columns}
        rows={rows}
        actions={actions}
        loading={isLoading}
        searchKeys={['name', 'email', 'role', 'phone_number', 'dept']}
        pageSize={10}
        toolbar={
          <div className={styles.filter}>
            <label htmlFor="um-role-filter" className={styles.filterLabel}>Role</label>
            <select id="um-role-filter" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
              <option value="">All roles</option>
              {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </div>
        }
        empty={<EmptyState icon={UserPlus} title="No users found">Try a different search or filter, or add a user.</EmptyState>}
      />

      {dialog === 'create' && (
        <Modal title="Add user" onClose={close}
          footer={<>
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button type="submit" form="um-create" loading={busy}>Create user</Button>
          </>}>
          <form id="um-create" onSubmit={handleManualCreate}>
            {formError && <ErrorState message={formError} />}
            <Field label="Full name" required data-autofocus value={newUser.name} onChange={e => setN('name')(e.target.value)} />
            <Field label="Email" type="email" required hint={EMAIL_HINT} pattern={EMAIL_PATTERN} title="Must be a @rajagiri.edu or @gmail.com email address" value={newUser.email} onChange={e => setN('email')(e.target.value)} />
            <Field label="Phone number" type="tel" required value={newUser.phone} onChange={e => setN('phone')(e.target.value)} />
            <Field label="Password" type="password" required autoComplete="new-password" value={newUser.password} onChange={e => setN('password')(e.target.value)} />
            <Select label="Role" value={newUser.role} onChange={setN('role')} options={ROLES} />
            <Select label="Blood group" value={newUser.bloodGroup} onChange={setN('bloodGroup')} placeholder="Select blood group" options={BLOOD_GROUPS.map(b => ({ label: b, value: b }))} />
            {newUser.role === 'student' && <Select label="Batch" value={newUser.batchId} onChange={setN('batchId')} placeholder="None" options={batchOptions} />}
          </form>
        </Modal>
      )}

      {dialog === 'import' && (
        <Modal title="Import users from CSV" onClose={close}
          footer={<>
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button type="submit" form="um-import" loading={busy}>Upload and process</Button>
          </>}>
          <form id="um-import" onSubmit={handleBulkImport}>
            {formError && <ErrorState message={formError} />}
            <Field label="CSV file" type="file" accept=".csv" data-autofocus hint="Headers required: Name, Email, Phone, BloodGroup, Password" error={undefined} onChange={e => { setImportFile(e.target.files[0]); setFormError(''); }} />
            <Select label="Role for all imported users" value={importRole} onChange={setImportRole} options={ROLES.filter(r => r.value !== 'admin')} />
            {importRole === 'student' && <Select label="Batch" value={importBatch} onChange={setImportBatch} placeholder="None" options={batchOptions} />}
          </form>
        </Modal>
      )}

      {dialog === 'edit' && (
        <Modal title="Edit user" onClose={close}
          footer={<>
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button type="submit" form="um-edit" loading={busy}>Save changes</Button>
          </>}>
          <form id="um-edit" onSubmit={handleUpdateUser}>
            {formError && <ErrorState message={formError} />}
            <Field label="Full name" data-autofocus value={editForm.name || ''} onChange={e => setE('name')(e.target.value)} />
            <Field label="Email" type="email" required hint={EMAIL_HINT} pattern={EMAIL_PATTERN} title="Must be a @rajagiri.edu or @gmail.com email address" value={editForm.email || ''} onChange={e => setE('email')(e.target.value)} />
            <Field label="Phone number" type="tel" value={editForm.phone_number || ''} onChange={e => setE('phone_number')(e.target.value)} />
            <Select label="Role" value={editForm.role || ''} onChange={setE('role')} options={ROLES} />
            <Select label="Blood group" value={editForm.blood_group || ''} onChange={setE('blood_group')} placeholder="Select blood group" options={BLOOD_GROUPS.map(b => ({ label: b, value: b }))} />
            {editForm.role === 'student' && <Select label="Batch" value={editForm.batch_id || ''} onChange={setE('batch_id')} placeholder="None" options={batchOptions} />}
            <Field label="New password" type="password" autoComplete="new-password" hint="Leave blank to keep the current password." value={editForm.password || ''} onChange={e => setE('password')(e.target.value)} />
          </form>
        </Modal>
      )}
    </div>
  );
};

export default UserManagement;
