// This file is src/pages/admin/RequestManagement.jsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Plus, Trash2, MapPin } from 'lucide-react';
import { getAllOpenRequests } from '../../services/publicService';
import { createBloodRequest, deleteBloodRequest, updateRequestStatus } from '../../services/adminService';
import { Button, Field, Modal, PageHeader, Tabs, DataTable, StatusBadge, EmptyState, ErrorState } from '../../components/ui';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import styles from './RequestManagement.module.css';

const GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const emptyForm = () => ({
  patient_name: '',
  patient_age: '',
  hospital_name: '',
  required_blood_group: 'A+',
  units_required: 1,
  patient_id: '',
  reason: '',
  bystander_name: '',
  bystander_number: '',
  required_date: new Date().toISOString().split('T')[0],
  google_maps_link: ''
});

const TAB_STATUS = { active: 'open', fulfilled: 'fulfilled', closed: 'closed' };

const RequestManagement = () => {
  const toast = useToast();
  const confirm = useConfirm();
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('active');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm());

  const fetchRequests = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setRequests(await getAllOpenRequests());
    } catch (err) {
      setError(String(err?.message || err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const closeForm = useCallback(() => setShowForm(false), []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createBloodRequest({ ...formData });
      toast.success('Blood request created successfully.');
      setFormData(emptyForm());
      setShowForm(false);
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (requestId) => {
    const ok = await confirm({ title: 'Delete request?', message: 'This request will be permanently removed.', confirmText: 'Delete' });
    if (!ok) return;
    try {
      await deleteBloodRequest(requestId);
      toast.success('Request deleted.');
      fetchRequests();
    } catch (err) {
      toast.error(String(err?.message || err));
    }
  };

  const handleStatusChange = async (requestId, newStatus) => {
    try {
      await updateRequestStatus(requestId, newStatus);
      toast.success('Status updated.');
      fetchRequests();
    } catch (err) {
      toast.error(String(err?.message || err));
    }
  };

  const counts = useMemo(() => {
    const c = { active: 0, fulfilled: 0, closed: 0 };
    requests.forEach(r => { const k = Object.keys(TAB_STATUS).find(t => TAB_STATUS[t] === r.status); if (k) c[k] += 1; });
    return c;
  }, [requests]);

  const rows = useMemo(
    () => requests.filter(r => r.status === TAB_STATUS[tab]).map(r => ({
      ...r,
      when: new Date(r.required_date || r.createdAt).toLocaleDateString('en-IN'),
      units_label: `${r.units_required} units`,
    })),
    [requests, tab]
  );

  const columns = [
    { key: 'when', header: 'Date' },
    { key: 'patient_name', header: 'Patient', render: r => <>{r.patient_name}{r.patient_age ? ` (${r.patient_age} yrs)` : ''}</> },
    { key: 'hospital_name', header: 'Hospital', render: r => (
      <span>
        {r.hospital_name}
        {r.google_maps_link && (
          <a className={styles.mapBtn} href={r.google_maps_link} target="_blank" rel="noopener noreferrer" aria-label={`View ${r.hospital_name} on map`}>
            <MapPin size={16} aria-hidden="true" />
          </a>
        )}
        {r.reason && <span className={styles.reason}>{r.reason}</span>}
      </span>
    ) },
    { key: 'required_blood_group', header: 'Need', render: r => <><span className={styles.bloodBadge}>{r.required_blood_group}</span> {r.units_label}</> },
    { key: 'bystander_name', header: 'Bystander', render: r => (
      <span>{r.bystander_name || '—'}{r.bystander_number && <span className={styles.reason}>{r.bystander_number}</span>}</span>
    ) },
    { key: 'status', header: 'Status', render: r => <StatusBadge status={r.status === 'open' ? 'active' : r.status} /> },
  ];

  const actions = (r) => (
    <div className={styles.rowActions}>
      <select className={styles.statusSelect} aria-label={`Change status for ${r.patient_name}`} value={r.status}
        onChange={(e) => handleStatusChange(r.id, e.target.value)}>
        <option value="open">Open</option>
        <option value="fulfilled">Fulfilled</option>
        <option value="closed">Closed</option>
      </select>
      <Button size="sm" variant="danger" onClick={() => handleDelete(r.id)} aria-label={`Delete request for ${r.patient_name}`}>
        <Trash2 size={16} aria-hidden="true" />
      </Button>
    </div>
  );

  const tabs = [
    { value: 'active', label: 'Active', count: counts.active },
    { value: 'fulfilled', label: 'Fulfilled', count: counts.fulfilled },
    { value: 'closed', label: 'Closed', count: counts.closed },
  ];

  return (
    <div className={styles.page}>
      <PageHeader title="Blood requests" description="Create and manage blood requests."
        actions={<Button onClick={() => setShowForm(true)}><Plus size={18} aria-hidden="true" />New request</Button>} />

      {error && <ErrorState message={error} onRetry={fetchRequests} />}

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Request status" />

      <div className={styles.tableArea}>
        <DataTable columns={columns} rows={rows} actions={actions} loading={isLoading} caption="Blood requests"
          searchKeys={['patient_name', 'hospital_name', 'required_blood_group', 'bystander_name', 'reason']}
          empty={<EmptyState title={`No ${tab} requests`}>Requests with this status will appear here.</EmptyState>} />
      </div>

      {showForm && (
        <Modal title="New blood request" onClose={closeForm}
          footer={<>
            <Button variant="secondary" onClick={closeForm}>Cancel</Button>
            <Button type="submit" form="new-request-form" loading={isSubmitting}>{isSubmitting ? 'Publishing...' : 'Publish request'}</Button>
          </>}>
          <form id="new-request-form" onSubmit={handleCreate} className={styles.form}>
            <Field label="Patient name" name="patient_name" value={formData.patient_name} onChange={handleChange} placeholder="e.g. Moosakutty Hydrose" required data-autofocus />
            <div className={styles.row}>
              <Field label="Patient ID" name="patient_id" value={formData.patient_id} onChange={handleChange} placeholder="e.g. 123940" />
              <Field label="Patient age" type="number" name="patient_age" value={formData.patient_age} onChange={handleChange} min="0" max="120" />
            </div>
            <div className={styles.row}>
              <Field as="select" label="Blood group" name="required_blood_group" value={formData.required_blood_group} onChange={handleChange}>
                {GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
              </Field>
              <Field label="Units required" type="number" name="units_required" value={formData.units_required} onChange={handleChange} min="1" required />
            </div>
            <Field label="Required date" type="date" name="required_date" value={formData.required_date} onChange={handleChange} required />
            <Field label="Reason / case" name="reason" value={formData.reason} onChange={handleChange} placeholder="e.g. Accident, Surgery" />
            <Field label="Hospital name" name="hospital_name" value={formData.hospital_name} onChange={handleChange} placeholder="e.g. Lakeshore Hospital Ernakulam" required />
            <div className={styles.row}>
              <Field label="Bystander name" name="bystander_name" value={formData.bystander_name} onChange={handleChange} />
              <Field label="Bystander number" type="tel" name="bystander_number" value={formData.bystander_number} onChange={handleChange}
                pattern="[0-9]{10}" maxLength="10" minLength="10" title="Phone number must be exactly 10 digits" hint="10 digits" />
            </div>
            <Field label="Google Maps link (optional)" name="google_maps_link" value={formData.google_maps_link} onChange={handleChange} placeholder="Paste Google Maps link" />
          </form>
        </Modal>
      )}
    </div>
  );
};

export default RequestManagement;
