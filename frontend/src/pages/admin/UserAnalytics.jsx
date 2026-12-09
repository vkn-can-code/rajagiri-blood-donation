import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Droplet, HeartHandshake, MessageSquare, CalendarDays, Mail, Phone, GraduationCap, Inbox } from 'lucide-react';
import { getUserAnalytics } from '../../services/adminService';
import { PageHeader, Card, StatCard, StatusBadge, EmptyState, ErrorState, Skeleton, Button, Tabs, Field, formatDate, roleLabel } from '../../components/ui';
import styles from './UserAnalytics.module.css';

const fmtMonthYear = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '';

const STATUS_MAP = {
  approved: ['approved'], rejected: ['rejected'], pending: ['pending'], open: ['active', 'Open'],
  fulfilled: ['fulfilled'], closed: ['closed'], new: ['pending', 'New'], contacted: ['pending', 'Contacted'],
  accepted: ['approved', 'Accepted'], auto_rejected: ['rejected', 'Auto rejected'],
};
const Badge = ({ status }) => {
  const [key, label] = STATUS_MAP[status] || [status];
  return <StatusBadge status={key} label={label} />;
};

const TYPE_LABEL = { donation: 'Donation', request: 'Blood request', response: 'Response given', registration: 'Camp registration' };

const ActivityCard = ({ item }) => {
  const Icon = item.icon;
  return (
    <li className={styles.actCard}>
      <span className={styles.actIcon}><Icon size={18} aria-hidden="true" /></span>
      <div className={styles.actContent}>
        <div className={styles.actHeader}>
          <span className={styles.actType}>{TYPE_LABEL[item.type]}</span>
          <span className={styles.actDate}>{formatDate(item.date)}</span>
        </div>
        <p className={styles.actTitle}>{item.title}</p>
        {item.subtitle && <p className={styles.actSub}>{item.subtitle}</p>}
        {item.meta && item.meta.some(Boolean) && (
          <ul className={styles.chips}>
            {item.meta.map((m, i) => m && <li key={i} className={styles.chip}>{m}</li>)}
          </ul>
        )}
      </div>
      <div className={styles.actStatus}><Badge status={item.status} /></div>
    </li>
  );
};

const UserAnalytics = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setData(await getUserAnalytics(userId));
    } catch (e) {
      setError(e.message || 'Failed to load analytics.');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => { load(); }, [load]);

  // ── Build unified timeline ───────────────────────────────
  const timeline = useMemo(() => {
    if (!data) return [];
    const items = [];

    data.donations.forEach(d => items.push({
      id: `don-${d.id}`,
      type: 'donation',
      date: d.donation_date || d.createdAt,
      status: d.status,
      title: d.Camp ? `Donated at ${d.Camp.title}` : 'Donation',
      subtitle: d.Camp ? `${d.Camp.location}` : 'Self-uploaded certificate',
      meta: [
        d.description || null,
        d.certificate_url === 'camp_entry' ? 'Camp Entry' : 'Self Upload',
      ],
      icon: Droplet,
    }));

    data.bloodRequests.forEach(r => items.push({
      id: `req-${r.id}`,
      type: 'request',
      date: r.createdAt,
      status: r.status,
      title: `Requested blood for ${r.patient_name}`,
      subtitle: r.hospital_name,
      meta: [
        r.required_blood_group ? `${r.required_blood_group}` : null,
        r.units_required ? `${r.units_required} unit${r.units_required > 1 ? 's' : ''} needed` : null,
        r.required_date ? `Required by ${formatDate(r.required_date)}` : null,
      ],
      icon: HeartHandshake,
    }));

    data.requestResponses.forEach(r => items.push({
      id: `resp-${r.id}`,
      type: 'response',
      date: r.createdAt,
      status: r.status,
      title: `Responded to request for ${r.BloodRequest?.patient_name || 'a patient'}`,
      subtitle: r.BloodRequest?.hospital_name || null,
      meta: [
        r.BloodRequest?.required_blood_group ? `${r.BloodRequest.required_blood_group}` : null,
        r.message || null,
      ],
      icon: MessageSquare,
    }));

    data.campRegistrations.forEach(r => items.push({
      id: `reg-${r.id}`,
      type: 'registration',
      date: r.createdAt,
      status: r.status,
      title: `Registered for ${r.Camp?.title || 'a camp'}`,
      subtitle: r.Camp ? `${r.Camp.location} · ${formatDate(r.Camp.camp_date)}` : null,
      meta: [],
      icon: CalendarDays,
    }));

    // Sort newest first
    return items.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [data]);

  // ── Filter + Search ──────────────────────────────────────
  const visible = useMemo(() => {
    let out = timeline;
    if (filter !== 'all') out = out.filter(i => i.type === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter(i =>
        i.title.toLowerCase().includes(q) ||
        (i.subtitle || '').toLowerCase().includes(q) ||
        (i.meta || []).some(m => (m || '').toLowerCase().includes(q))
      );
    }
    return out;
  }, [timeline, filter, search]);

  // ── Group by month ───────────────────────────────────────
  const grouped = useMemo(() => {
    const map = {};
    visible.forEach(item => {
      const key = fmtMonthYear(item.date);
      if (!map[key]) map[key] = [];
      map[key].push(item);
    });
    return map;
  }, [visible]);

  const back = <Button variant="secondary" onClick={() => navigate(-1)}><ArrowLeft size={18} aria-hidden="true" />Back</Button>;

  if (isLoading) return (
    <div className={styles.pageWrap}>
      <PageHeader title="User analytics" actions={back} />
      <Card><Skeleton height={80} /></Card>
      <Card><Skeleton height={240} /></Card>
    </div>
  );

  if (error || !data) return (
    <div className={styles.pageWrap}>
      <PageHeader title="User analytics" actions={back} />
      <ErrorState message={error || 'No data available.'} onRetry={load} />
    </div>
  );

  const { user, stats } = data;
  const TYPE_FILTERS = [
    { value: 'all', label: 'All activity', count: timeline.length },
    { value: 'donation', label: 'Donations', count: data.donations.length },
    { value: 'request', label: 'Requests', count: data.bloodRequests.length },
    { value: 'response', label: 'Responses', count: data.requestResponses.length },
    { value: 'registration', label: 'Camps', count: data.campRegistrations.length },
  ];
  const kpis = [
    { label: 'Donations', value: stats.approvedDonations, icon: Droplet },
    { label: `Blood unit${stats.totalBloodUnits !== 1 ? 's' : ''} donated`, value: stats.totalBloodUnits, icon: Droplet },
    { label: 'Requests', value: stats.totalRequests, icon: HeartHandshake },
    { label: 'Responses', value: stats.acceptedResponses, icon: MessageSquare },
    { label: 'Camps', value: stats.campRegistrations, icon: CalendarDays },
  ];
  const notes = [
    stats.rejectedDonations > 0 && `${stats.rejectedDonations} rejected donation${stats.rejectedDonations > 1 ? 's' : ''}`,
    stats.pendingDonations > 0 && `${stats.pendingDonations} donation${stats.pendingDonations > 1 ? 's' : ''} pending approval`,
    stats.fulfilledRequests > 0 && `${stats.fulfilledRequests} blood request${stats.fulfilledRequests > 1 ? 's' : ''} fulfilled`,
  ].filter(Boolean);

  return (
    <div className={styles.pageWrap}>
      <PageHeader title={user.name} description="User activity timeline and donation statistics." actions={back} />

      <Card as="section" aria-label="Profile">
        <div className={styles.tags}>
          <StatusBadge status="neutral" label={roleLabel(user.role)} />
          {user.blood_group && <StatusBadge status="rejected" label={user.blood_group} />}
          {user.has_donated && <StatusBadge status="approved" label="Verified donor" />}
        </div>
        <ul className={styles.meta}>
          {user.email && <li><Mail size={16} aria-hidden="true" /><span>{user.email}</span></li>}
          {user.phone_number && <li><Phone size={16} aria-hidden="true" /><span>{user.phone_number}</span></li>}
          {user.StudentBatch && <li><GraduationCap size={16} aria-hidden="true" /><span>{user.StudentBatch.Department?.name && `${user.StudentBatch.Department.name} · `}{user.StudentBatch.batch_name}</span></li>}
        </ul>
        {user.last_donation_date && <p className={styles.last}>Last donated on {formatDate(user.last_donation_date)}</p>}
      </Card>

      <section className={styles.kpis} aria-label="Key figures">
        {kpis.map(k => <StatCard key={k.label} value={k.value} label={k.label} icon={k.icon} />)}
      </section>
      {notes.length > 0 && (
        <ul className={styles.notes} aria-label="Highlights">{notes.map(n => <li key={n}>{n}</li>)}</ul>
      )}

      <Card as="section" aria-labelledby="ua-tl">
        <h2 id="ua-tl" className={styles.sectionTitle}>Activity timeline</h2>
        <div className={styles.toolbar}>
          <Tabs label="Activity type" tabs={TYPE_FILTERS} value={filter} onChange={setFilter} />
          <Field label="Search activity" type="search" placeholder="Search activity" value={search} onChange={e => setSearch(e.target.value)} className={styles.search} />
        </div>
        <p className="sr-only" aria-live="polite">{visible.length} events shown</p>
        {visible.length === 0 ? (
          <EmptyState icon={Inbox} title="No activity found">{search ? 'Try clearing the search.' : 'This user has no recorded activity yet.'}</EmptyState>
        ) : (
          Object.entries(grouped).map(([month, items]) => (
            <div key={month} className={styles.monthGroup}>
              <h3 className={styles.monthLabel}>{month} <span className={styles.monthCount}>{items.length} event{items.length > 1 ? 's' : ''}</span></h3>
              <ul className={styles.monthItems}>
                {items.map(item => <ActivityCard key={item.id} item={item} />)}
              </ul>
            </div>
          ))
        )}
      </Card>
    </div>
  );
};

export default UserAnalytics;
