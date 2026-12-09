// src/pages/faculty/MyClass.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Trash2, BarChart3, UploadCloud, Users } from 'lucide-react';
import {
  getMyClass, addStudentToClass, removeStudentFromClass, importStudents,
} from '../../services/facultyService';
import { useToast } from '../../context/ToastContext';
import {
  PageHeader, Card, Button, Field, Tabs, Modal, DataTable, EmptyState, ErrorState, Skeleton, StatusBadge, initials,
} from '../../components/ui';
import styles from './MyClass.module.css';

const MyClass = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const initialTab = new URLSearchParams(search).get('tab') === 'import' ? 'import' : 'manual';

  const [batch, setBatch] = useState(null);
  const [allBatches, setAllBatches] = useState([]);
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState('');
  const [activeTab, setActiveTab] = useState(initialTab);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [selectedBatchId, setSelectedBatchId] = useState('all');
  const [pagination, setPagination] = useState({ totalItems: 0, totalPages: 0 });

  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [importFile, setImportFile] = useState(null);
  const [formBatchId, setFormBatchId] = useState('');
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(null);

  useEffect(() => {
    const handler = setTimeout(() => { setDebouncedSearch(searchTerm); setPage(1); }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchMyClass = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getMyClass(page, limit, debouncedSearch, selectedBatchId);
      setBatch(data.batch);
      setAllBatches(data.allBatches || []);
      if (data.selectedBatchId && data.selectedBatchId !== selectedBatchId && selectedBatchId === 'all') {
        setSelectedBatchId(data.selectedBatchId.toString());
      }
      setStudents(data.students);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, debouncedSearch, selectedBatchId]);

  useEffect(() => { fetchMyClass(); }, [fetchMyClass]);

  useEffect(() => { if (selectedBatchId !== 'all') setFormBatchId(selectedBatchId); }, [selectedBatchId]);

  const pickBatch = (id) => { setSelectedBatchId(String(id)); setPage(1); };

  const targetBatch = () => (allBatches.length === 1 ? allBatches[0].id : formBatchId);

  const handleAddStudent = async (e) => {
    e.preventDefault();
    const target = targetBatch();
    if (!target) return setFormError('Please select a target batch for the student.');
    setFormError('');
    try {
      setBusy(true);
      const result = await addStudentToClass({
        name: newName, email: newEmail, phone_number: newPhone, password: newPassword, batch_id: target,
      });
      toast.success(result.message || 'Student added');
      setNewName(''); setNewEmail(''); setNewPhone(''); setNewPassword('');
      fetchMyClass();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleBulkImport = async (e) => {
    e.preventDefault();
    const target = targetBatch();
    if (!target) return setFormError('Please select a target batch for the import.');
    if (!importFile) return setFormError('Please select a CSV file.');
    setFormError('');
    const formData = new FormData();
    formData.append('file', importFile);
    formData.append('batch_id', target);
    try {
      setBusy(true);
      const res = await importStudents(formData);
      toast.success(res.message || 'Roster imported');
      setImportFile(null);
      fetchMyClass();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const confirmRemove = async () => {
    const s = removing;
    try {
      setBusy(true);
      const result = await removeStudentFromClass(s.id);
      toast.success(result.message || 'Student removed');
      setRemoving(null);
      fetchMyClass();
    } catch (err) {
      setRemoving(null);
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const batchSelect = allBatches.length > 1 && (
    <Field as="select" label="Target batch" required value={formBatchId} onChange={(e) => setFormBatchId(e.target.value)}>
      <option value="">Select a batch…</option>
      {allBatches.map((b) => <option key={b.id} value={b.id}>{b.batch_name}</option>)}
    </Field>
  );

  const columns = [
    {
      key: 'name', header: 'Student',
      render: (s) => (
        <span className={styles.person}>
          <span className={styles.avatar} aria-hidden="true">{initials(s.name)}</span>
          <span className={styles.personText}><strong>{s.name}</strong><span>ID #{s.id}</span></span>
        </span>
      ),
    },
    {
      key: 'email', header: 'Contact',
      render: (s) => <span className={styles.contact}>{s.email}<br />{s.phone_number}</span>,
    },
    {
      key: 'batch', header: 'Batch',
      render: (s) => <StatusBadge status="info" label={s.StudentBatch ? s.StudentBatch.batch_name : 'Assigned'} />,
    },
  ];

  if (isLoading && !batch) return <div className={styles.page}><Skeleton height={80} /><Skeleton height={320} /></div>;

  return (
    <div className={styles.page}>
      <PageHeader title="My class" description="Manage your roster, add students and import batches." />

      {batch && (
        <Card className={styles.batchCard}>
          <h2 className={styles.batchName}>{batch.batch_name}</h2>
          <p className={styles.batchDetails}>
            {batch.department || 'Department view'}{batch.current_semester ? ` · Semester ${batch.current_semester}` : ''}
          </p>
        </Card>
      )}

      {error && <ErrorState message={error} onRetry={fetchMyClass} />}

      <div className={styles.grid}>
        <Card as="section" aria-label="Add students" className={styles.formCard}>
          <Tabs label="Add students" value={activeTab} onChange={(v) => { setActiveTab(v); setFormError(''); }}
            tabs={[{ value: 'manual', label: 'Add manually' }, { value: 'import', label: 'Import CSV' }]} />
          <div className={styles.formBody}>
            {formError && <ErrorState message={formError} />}
            {activeTab === 'manual' ? (
              <form onSubmit={handleAddStudent} className={styles.form}>
                {batchSelect}
                <Field label="Full name" required value={newName} onChange={(e) => setNewName(e.target.value)} />
                <Field label="Email address" type="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
                <Field label="Phone number" type="tel" required value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
                <Field label="Default password" type="password" required minLength={6} autoComplete="new-password"
                  hint="At least 6 characters." value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                <Button type="submit" block loading={busy}>Add student</Button>
              </form>
            ) : (
              <form onSubmit={handleBulkImport} className={styles.form}>
                {batchSelect}
                <div className={styles.drop}>
                  <UploadCloud size={28} aria-hidden="true" />
                  <Field label="CSV file" type="file" accept=".csv" required
                    hint="Columns: Name, Email, Phone, BloodGroup (optional)"
                    onChange={(e) => setImportFile(e.target.files[0] || null)} />
                </div>
                <Button type="submit" block loading={busy}>Import roster</Button>
              </form>
            )}
          </div>
        </Card>

        <section aria-labelledby="roster-h" className={styles.roster}>
          <h2 id="roster-h" className={styles.sectionTitle}>
            <Users size={20} aria-hidden="true" /> Student roster <span className={styles.count}>({pagination.totalItems || 0})</span>
          </h2>

          {allBatches.length > 1 && (
            <div className={styles.chips} role="group" aria-label="Filter by batch">
              <button type="button" className={styles.chip} aria-pressed={selectedBatchId === 'all'} onClick={() => pickBatch('all')}>All batches</button>
              {allBatches.map((b) => (
                <button key={b.id} type="button" className={styles.chip} aria-pressed={String(selectedBatchId) === String(b.id)} onClick={() => pickBatch(b.id)}>
                  {b.batch_name}
                </button>
              ))}
            </div>
          )}

          <DataTable
            columns={columns}
            rows={students}
            searchable={false}
            loading={isLoading}
            pageSize={limit}
            caption="Student roster"
            toolbar={
              <div className={styles.search}>
                <Search size={18} aria-hidden="true" />
                <input type="search" aria-label="Search students" placeholder="Search students" value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
            }
            empty={<EmptyState icon={Users} title="No students found">No students match your search.</EmptyState>}
            actions={(s) => (
              <div className={styles.rowActions}>
                <Button size="sm" variant="secondary" onClick={() => navigate(`/admin/users/${s.id}/analytics`)}>
                  <BarChart3 size={16} aria-hidden="true" />Analytics<span className="sr-only"> for {s.name}</span>
                </Button>
                <Button size="sm" variant="danger" onClick={() => setRemoving(s)}>
                  <Trash2 size={16} aria-hidden="true" />Remove<span className="sr-only"> {s.name}</span>
                </Button>
              </div>
            )}
          />

          {pagination.totalPages > 1 && (
            <div className={styles.pager}>
              <Button size="sm" variant="secondary" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</Button>
              <span className={styles.pageText}>Page {page} of {pagination.totalPages}</span>
              <Button size="sm" variant="secondary" disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}>Next</Button>
            </div>
          )}
        </section>
      </div>

      {removing && (
        <Modal title="Remove student" onClose={() => setRemoving(null)}
          footer={<>
            <Button variant="secondary" onClick={() => setRemoving(null)}>Cancel</Button>
            <Button variant="danger" loading={busy} onClick={confirmRemove}>Remove</Button>
          </>}>
          <p>Remove {removing.name} from this class?</p>
        </Modal>
      )}
    </div>
  );
};

export default MyClass;
