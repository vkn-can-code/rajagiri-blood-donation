// This file is src/pages/admin/CampDetails.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  getCampById, 
  getCampDonations, 
  updateCamp,
  getCampRegistrations,
  updateRegistrationStatus
} from '../../services/adminService';
import styles from './CampDetails.module.css';
import { Button, Card, Field, Tabs, DataTable, StatusBadge, EmptyState, ErrorState, Skeleton, PageHeader, formatDate } from '../../components/ui';
import { useToast } from '../../context/ToastContext';

// --- Main Component ---
const CampDetails = () => {
  const { id: campId } = useParams(); // Get camp ID from URL
  const navigate = useNavigate();
  const toast = useToast();
  const [camp, setCamp] = useState(null);
  const [donations, setDonations] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form state
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('');
  const [campDate, setCampDate] = useState('');
  const [gmapsLink, setGmapsLink] = useState('');

  // Fetch all camp data
  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [campData, donationsData, registrationsData] = await Promise.all([
        getCampById(campId),
        getCampDonations(campId),
        getCampRegistrations(campId)
      ]);

      // Pre-fill state with fetched data
      setCamp(campData);
      setDonations(donationsData);
      setRegistrations(registrationsData);
      setTitle(campData.title);
      setLocation(campData.location);
      setAddress(campData.address || '');
      setGmapsLink(campData.google_maps_link || '');
      // Format date for datetime-local input
      const date = new Date(campData.camp_date);
      date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
      setCampDate(date.toISOString().slice(0, 16));

    } catch (err) {
      setError(err.toString());
    } finally {
      setIsLoading(false);
    }
  }, [campId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Handle Form Update
  const handleUpdate = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const campData = { 
        title, 
        location, 
        address, 
        camp_date: campDate,
        google_maps_link: gmapsLink
      };
      
      const result = await updateCamp(campId, campData);
      toast.success(result.message || 'Camp updated successfully!');
      setCamp(result.camp); // Update state with new camp data
    } catch (err) {
      toast.error(err.toString());
    }
  };

  const handleUpdateStatus = async (regId, status) => {
    try {
      await updateRegistrationStatus(campId, regId, status);
      // Refresh registrations
      const newRegs = await getCampRegistrations(campId);
      setRegistrations(newRegs);
    } catch (err) {
      toast.error(err.toString());
    }
  };

  if (isLoading) return <div className={styles.pageContainer} aria-busy="true"><Skeleton height={32} width="40%" /><Skeleton height={200} style={{ marginTop: 16 }} /></div>;
  if (error && !camp) return <div className={styles.pageContainer}><ErrorState message={error} onRetry={fetchData} /></div>;

  const regRows = registrations.map(r => ({
    ...r,
    name: r.User?.name || 'Unknown',
    email: r.User?.email || '-',
    phone: r.User?.phone_number || '-',
  }));
  const donRows = donations.map(d => ({
    ...d,
    name: d.User?.name || 'Unknown User',
    email: d.User?.email || '-',
    phone: d.User?.phone_number || '-',
    date: formatDate(d.donation_date),
  }));

  const yn = (v) => (v ? 'Y' : 'N');
  const regColumns = [
    { key: 'name', header: 'Name', render: r => <span><strong>{r.name}</strong><span className={styles.sub}>{r.email}</span>{r.phone !== '-' ? <a className={styles.sub} href={`tel:${r.phone}`}>{r.phone}</a> : null}</span> },
    { key: 'answers', header: 'Answers', render: r => (
      <span className={styles.answers}>
        Wgt&gt;45: {yn(r.weight_over_45)} | Donated: {yn(r.already_donated)} | Surg: {yn(r.major_surgery)} | Med: {yn(r.on_medication)} | Tattoo: {yn(r.tattoo_piercing)} | Alc: {yn(r.consumed_alcohol)} | Dent: {yn(r.dental_work)} | Preg/B: {yn(r.pregnant_breastfeeding)} | Dis: {yn(r.history_disease)}
      </span>
    ) },
    { key: 'status', header: 'Status', render: r => (
      <StatusBadge status={r.status === 'auto_rejected' ? 'rejected' : r.status} label={r.status === 'auto_rejected' ? 'Auto rejected' : undefined} />
    ) },
  ];
  const regActions = (r) => (
    <div className={styles.rowActions}>
      {r.status === 'pending' && <>
        <Button size="sm" onClick={() => handleUpdateStatus(r.id, 'approved')} aria-label={`Approve ${r.name}`}>Approve</Button>
        <Button size="sm" variant="danger" onClick={() => handleUpdateStatus(r.id, 'rejected')} aria-label={`Reject ${r.name}`}>Reject</Button>
      </>}
      {r.status === 'approved' && <Button size="sm" variant="danger" onClick={() => handleUpdateStatus(r.id, 'rejected')} aria-label={`Revoke ${r.name}`}>Revoke</Button>}
      {r.status === 'auto_rejected' && <Button size="sm" onClick={() => handleUpdateStatus(r.id, 'approved')} aria-label={`Force approve ${r.name}`}>Force approve</Button>}
    </div>
  );
  const donColumns = [
    { key: 'name', header: 'Participant' },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
    { key: 'date', header: 'Donation date' },
  ];

  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'registrations', label: 'Registrations', count: registrations.length },
    { value: 'donations', label: 'Donations', count: donations.length },
    { value: 'data', label: 'Data entry' },
  ];
  const onTab = (v) => {
    if (v === 'data') navigate(`/admin/camps/${campId}/data-entry`);
    else setActiveTab(v);
  };

  return (
    <div className={styles.pageContainer}>
      <Link to="/admin/camps" className={styles.backLink}>&larr; Back to all camps</Link>
      <PageHeader title={camp?.title || 'Camp details'}
        description={camp ? `${formatDate(camp.camp_date)} · ${camp.location}` : undefined}
        actions={<Button onClick={() => navigate(`/admin/camps/${campId}/data-entry`)}>Data entry</Button>} />

      {error && <ErrorState message={error} />}

      <Tabs tabs={tabs} value={activeTab} onChange={onTab} label="Camp sections" />

      <div className={styles.panel}>
        {activeTab === 'overview' && (
          <Card>
            <form onSubmit={handleUpdate} className={styles.form}>
              <Field label="Camp title" id="title" value={title} onChange={e => setTitle(e.target.value)} required />
              <Field label="Venue name" id="location" value={location} onChange={e => setLocation(e.target.value)} required />
              <Field label="Date and time" id="campDate" type="datetime-local" value={campDate} onChange={e => setCampDate(e.target.value)} required />
              <Field as="textarea" rows={2} label="Full address" id="address" value={address} onChange={e => setAddress(e.target.value)} />
              <Field label="Google Maps link (optional)" id="gmapsLink" type="url" value={gmapsLink} onChange={e => setGmapsLink(e.target.value)} placeholder="https://maps.app.goo.gl/..." />
              <div><Button type="submit">Save changes</Button></div>
            </form>
          </Card>
        )}
        {activeTab === 'registrations' && (
          <DataTable columns={regColumns} rows={regRows} actions={regActions} caption="Registrations"
            searchKeys={['name', 'email', 'phone', 'status']}
            empty={<EmptyState title="No registrations found" />} />
        )}
        {activeTab === 'donations' && (
          <DataTable columns={donColumns} rows={donRows} caption="Donations"
            searchKeys={['name', 'email', 'phone']}
            empty={<EmptyState title="No participants found for this camp" />} />
        )}
      </div>
    </div>
  );
};

export default CampDetails;
