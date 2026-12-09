import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Pencil, Trash2 } from 'lucide-react';
import { getAllCamps } from '../../services/publicService';
import { createCamp, deleteCamp, updateCamp } from '../../services/adminService';
import { Button, Field, Modal, PageHeader, Tabs, DataTable, EmptyState, ErrorState, StatusBadge } from '../../components/ui';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import styles from './CampManagement.module.css';

const emptyCreate = { title: '', location: '', address: '', camp_date: '', google_maps_link: '' };

const CampManagement = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const [camps, setCamps] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('upcoming');

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState(emptyCreate);
  const [editingCamp, setEditingCamp] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  const fetchCamps = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getAllCamps(page, limit, searchQuery);
      if (data && data.camps) {
        setCamps(data.camps);
        setTotalPages(data.totalPages);
        setTotalItems(data.totalItems);
      } else {
        setCamps(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load camps.');
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, searchQuery]);

  useEffect(() => { fetchCamps(); }, [fetchCamps]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(searchInput);
  };

  const setC = (k) => (e) => setCreateForm(f => ({ ...f, [k]: e.target.value }));
  const setE = (k) => (e) => setEditForm(f => ({ ...f, [k]: e.target.value }));

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createCamp({ ...createForm });
      toast.success('Camp created successfully!');
      setCreateForm(emptyCreate);
      setShowCreate(false);
      fetchCamps();
    } catch (err) {
      toast.error(err.message, 'Creation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = await confirm({ title: 'Delete camp?', message: 'This action cannot be undone.', confirmText: 'Yes, delete' });
    if (!ok) return;
    try {
      await deleteCamp(id);
      toast.success('Camp deleted.');
      fetchCamps();
    } catch (err) {
      toast.error(err.message, 'Delete failed');
    }
  };

  const startEdit = (camp) => {
    setEditingCamp(camp.id);
    const date = new Date(camp.camp_date);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    setEditForm({ ...camp, camp_date: date.toISOString().slice(0, 16) });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateCamp(editingCamp, editForm);
      toast.success('Camp updated successfully!');
      setEditingCamp(null);
      fetchCamps();
    } catch (err) {
      toast.error(err.message, 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const closeCreate = useCallback(() => setShowCreate(false), []);
  const closeEdit = useCallback(() => setEditingCamp(null), []);

  const { rows, counts } = useMemo(() => {
    const now = Date.now();
    const withState = camps.map(c => ({
      ...c,
      isPast: new Date(c.camp_date).getTime() < now,
      when: new Date(c.camp_date).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    }));
    return {
      counts: { upcoming: withState.filter(c => !c.isPast).length, past: withState.filter(c => c.isPast).length },
      rows: withState.filter(c => (tab === 'past' ? c.isPast : !c.isPast)),
    };
  }, [camps, tab]);

  const columns = [
    { key: 'title', header: 'Camp' },
    { key: 'when', header: 'Date and time' },
    { key: 'location', header: 'Venue', render: c => <span>{c.location}{c.address && <span className={styles.sub}>{c.address}</span>}</span> },
    { key: 'isPast', header: 'Status', render: c => <StatusBadge status={c.isPast ? 'closed' : 'active'} label={c.isPast ? 'Past' : 'Upcoming'} /> },
  ];

  const actions = (c) => (
    <div className={styles.rowActions}>
      <Button size="sm" variant="secondary" onClick={() => navigate(`/admin/camps/${c.id}`)} aria-label={`View details for ${c.title}`}><Eye size={16} aria-hidden="true" />View</Button>
      <Button size="sm" variant="secondary" onClick={() => startEdit(c)} aria-label={`Edit ${c.title}`}><Pencil size={16} aria-hidden="true" />Edit</Button>
      <Button size="sm" variant="danger" onClick={() => handleDelete(c.id)} aria-label={`Delete ${c.title}`}><Trash2 size={16} aria-hidden="true" /></Button>
    </div>
  );

  const tabs = [
    { value: 'upcoming', label: 'Upcoming', count: counts.upcoming },
    { value: 'past', label: 'Past', count: counts.past },
  ];

  return (
    <div className={styles.page}>
      <PageHeader title="Camp management" description="Schedule and manage blood donation drives."
        actions={<Button onClick={() => setShowCreate(true)}><Plus size={18} aria-hidden="true" />New camp</Button>} />

      {error && <ErrorState message={error} onRetry={fetchCamps} />}
      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Camp timing" />

      <DataTable columns={columns} rows={rows} loading={isLoading} searchable={false} pageSize={100}
        caption="Donation camps" actions={actions}
        toolbar={
          <form onSubmit={handleSearchSubmit} className={styles.searchForm} role="search">
            <div className={styles.search}>
              <Search size={18} aria-hidden="true" />
              <input type="search" aria-label="Search camps" placeholder="Search camps" value={searchInput} onChange={e => setSearchInput(e.target.value)} />
            </div>
            <Button type="submit" variant="secondary">Search</Button>
          </form>
        }
        empty={<EmptyState title={`No ${tab} camps`}>{totalItems ? 'Try the other tab or another search.' : 'Create a camp to get started.'}</EmptyState>} />

      {!isLoading && totalPages > 0 && (
        <div className={styles.pager}>
          <label className={styles.perPage}>
            <span>Per page</span>
            <select value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}>
              <option value={5}>5</option><option value={10}>10</option><option value={20}>20</option>
            </select>
          </label>
          <Button size="sm" variant="secondary" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</Button>
          <span className={styles.pageText}>Page {page} of {totalPages}</span>
          <Button size="sm" variant="secondary" disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</Button>
        </div>
      )}

      {showCreate && (
        <Modal title="Schedule new camp" onClose={closeCreate}
          footer={<>
            <Button variant="secondary" onClick={closeCreate}>Cancel</Button>
            <Button type="submit" form="create-camp-form" loading={saving}>Create camp</Button>
          </>}>
          <form id="create-camp-form" onSubmit={handleCreate} className={styles.form}>
            <Field label="Camp title" value={createForm.title} onChange={setC('title')} placeholder="e.g., Annual Drive" required data-autofocus />
            <Field label="Venue name" value={createForm.location} onChange={setC('location')} placeholder="e.g., Main Hall" required />
            <Field label="Date and time" type="datetime-local" value={createForm.camp_date} onChange={setC('camp_date')} required />
            <Field as="textarea" rows={2} label="Full address" value={createForm.address} onChange={setC('address')} placeholder="Street, City..." />
            <Field label="Google Maps link (optional)" type="url" value={createForm.google_maps_link} onChange={setC('google_maps_link')} placeholder="https://maps.app.goo.gl/..." />
          </form>
        </Modal>
      )}

      {editingCamp && (
        <Modal title="Edit camp details" onClose={closeEdit}
          footer={<>
            <Button variant="secondary" onClick={closeEdit}>Cancel</Button>
            <Button type="submit" form="edit-camp-form" loading={saving}>Save changes</Button>
          </>}>
          <form id="edit-camp-form" onSubmit={handleUpdate} className={styles.form}>
            <Field label="Title" value={editForm.title || ''} onChange={setE('title')} data-autofocus />
            <Field label="Date and time" type="datetime-local" value={editForm.camp_date || ''} onChange={setE('camp_date')} />
            <Field label="Venue name" value={editForm.location || ''} onChange={setE('location')} />
            <Field as="textarea" rows={2} label="Full address" value={editForm.address || ''} onChange={setE('address')} />
            <Field label="Google Maps link (optional)" type="url" value={editForm.google_maps_link || ''} onChange={setE('google_maps_link')} placeholder="https://maps.app.goo.gl/..." />
          </form>
        </Modal>
      )}
    </div>
  );
};

export default CampManagement;
