import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Users, Droplet, CalendarDays, BadgeCheck, ChevronRight, Table2, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getAllUsers, getAllRequestsAdmin } from '../../services/adminService';
import { getAllCamps } from '../../services/publicService';
import { PageHeader, Card, StatCard, StatusBadge, EmptyState, ErrorState, Skeleton, Button, formatDate } from '../../components/ui';
import styles from './AdminDashboard.module.css';

const MONTHS = 6;

const ChartCard = ({ title, description, chart, columns, rows }) => {
  const [asTable, setAsTable] = useState(false);
  return (
    <Card className={styles.chartCard}>
      <div className={styles.cardHead}>
        <div>
          <h2 className={styles.cardTitle}>{title}</h2>
          <p className={styles.cardDesc}>{description}</p>
        </div>
        <Button size="sm" variant="secondary" aria-pressed={asTable} onClick={() => setAsTable(v => !v)}>
          {asTable ? <BarChart3 size={16} aria-hidden="true" /> : <Table2 size={16} aria-hidden="true" />}
          {asTable ? 'View as chart' : 'View as table'}
        </Button>
      </div>
      {asTable ? (
        <table className={styles.dataTable}>
          <caption className="sr-only">{title}</caption>
          <thead><tr>{columns.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]}>{r.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
        </table>
      ) : chart}
    </Card>
  );
};

const AdminDashboard = () => {
  const [state, setState] = useState({ loading: true, error: null });
  const [data, setData] = useState({ users: 0, activeRequests: 0, camps: 0, pending: 0, monthly: [], groups: [], attention: [] });

  const load = useCallback(async () => {
    setState({ loading: true, error: null });
    try {
      const [users, requests] = await Promise.all([getAllUsers(), getAllRequestsAdmin()]);
      let campsList = [];
      try {
        const c = await getAllCamps(1, 100);
        campsList = Array.isArray(c) ? c : (c?.camps || []);
      } catch (e) { /* camps KPI is optional */ }

      const now = new Date();
      const buckets = [];
      for (let i = MONTHS - 1; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        buckets.push({ key: `${d.getFullYear()}-${d.getMonth()}`, name: d.toLocaleDateString('en-US', { month: 'short' }), donations: 0 });
      }
      const groups = {};
      let pending = 0;
      const pendingByRequest = [];
      requests.forEach(r => {
        let pendingHere = 0;
        (r.RequestResponses || []).forEach(resp => {
          if (resp.status !== 'accepted') return;
          const d = new Date(resp.updatedAt || resp.createdAt || r.createdAt);
          const b = buckets.find(x => x.key === `${d.getFullYear()}-${d.getMonth()}`);
          if (b) b.donations += 1;
          const g = r.required_blood_group || 'Other';
          groups[g] = (groups[g] || 0) + 1;
          if (resp.certificate_status !== 'granted') { pending += 1; pendingHere += 1; }
        });
        if (pendingHere) pendingByRequest.push({ id: r.id, hospital: r.hospital_name, count: pendingHere });
      });

      const attention = [];
      const open = requests.filter(r => r.status === 'open');
      if (pending) attention.push({ id: 'cert', tone: 'warning', label: `${pending} donation certificate${pending === 1 ? '' : 's'} awaiting approval`, to: '/admin/requests' });
      open.slice().sort((a, b) => new Date(a.required_date || a.createdAt) - new Date(b.required_date || b.createdAt)).slice(0, 4).forEach(r => {
        attention.push({ id: `req-${r.id}`, tone: 'danger', label: `${r.required_blood_group} needed at ${r.hospital_name} (${r.units_required} unit${r.units_required > 1 ? 's' : ''})`, meta: `Required ${formatDate(r.required_date || r.createdAt)}`, to: '/admin/requests' });
      });

      setData({
        users: users.length,
        activeRequests: open.length,
        camps: campsList.filter(c => new Date(c.camp_date) >= now).length,
        pending,
        monthly: buckets,
        groups: Object.entries(groups).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value),
        attention,
      });
      setState({ loading: false, error: null });
    } catch (err) {
      setState({ loading: false, error: err.message || 'Failed to load dashboard data.' });
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const maxGroup = useMemo(() => Math.max(1, ...data.groups.map(g => g.value)), [data.groups]);
  const totalGroup = data.groups.reduce((a, g) => a + g.value, 0);

  const kpis = [
    { label: 'Total donors', value: data.users, icon: Users, to: '/admin/users' },
    { label: 'Active requests', value: data.activeRequests, icon: Droplet, to: '/admin/requests' },
    { label: 'Upcoming camps', value: data.camps, icon: CalendarDays, to: '/admin/camps' },
    { label: 'Pending approvals', value: data.pending, icon: BadgeCheck, to: '/admin/requests' },
  ];

  return (
    <div className={styles.page}>
      <PageHeader title="Dashboard" description="Overview of blood donation activity." />
      {state.error && <ErrorState message={state.error} onRetry={load} />}

      <section className={styles.kpis} aria-label="Key figures">
        {kpis.map(k => (
          <Link key={k.label} to={k.to} className={styles.kpiLink} aria-label={state.loading ? k.label : `${k.label}: ${k.value}. Open`}>
            {state.loading ? <Card><Skeleton height={44} /></Card> : <StatCard value={k.value} label={k.label} icon={k.icon} />}
          </Link>
        ))}
      </section>

      <section className={styles.grid}>
        <ChartCard
          title="Donations per month"
          description={`Accepted donor responses, last ${MONTHS} months`}
          columns={['Month', 'Donations']}
          rows={data.monthly.map(m => [m.name, m.donations])}
          chart={state.loading ? <Skeleton height={240} /> : (
            <div className={styles.chart} role="img" aria-label={`Bar chart of donations per month: ${data.monthly.map(m => `${m.name} ${m.donations}`).join(', ')}`}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.monthly} margin={{ top: 8, right: 8, bottom: 24, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--ink-500)', fontSize: 12 }} label={{ value: 'Month', position: 'insideBottom', offset: -16, fill: 'var(--ink-500)', fontSize: 12 }} />
                  <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: 'var(--ink-500)', fontSize: 12 }} label={{ value: 'Donations', angle: -90, position: 'insideLeft', fill: 'var(--ink-500)', fontSize: 12 }} />
                  <Tooltip cursor={{ fill: 'var(--brand-50)' }} />
                  <Bar dataKey="donations" name="Donations" fill="var(--brand-600)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        />

        <ChartCard
          title="Blood-group distribution"
          description="Accepted donations by requested blood group"
          columns={['Blood group', 'Donations', 'Share']}
          rows={data.groups.map(g => [g.name, g.value, `${Math.round((g.value / totalGroup) * 100)}%`])}
          chart={state.loading ? <Skeleton height={240} /> : !data.groups.length ? (
            <EmptyState title="No donations yet">Distribution appears once donors respond to requests.</EmptyState>
          ) : (
            <ul className={styles.bars}>
              {data.groups.map(g => (
                <li key={g.name} className={styles.barRow}>
                  <span className={styles.barLabel}>{g.name}</span>
                  <span className={styles.barTrack}><span className={styles.barFill} style={{ width: `${(g.value / maxGroup) * 100}%` }} /></span>
                  <span className={styles.barValue}>{g.value}</span>
                </li>
              ))}
            </ul>
          )}
        />
      </section>

      <Card>
        <h2 className={styles.cardTitle}>Needs attention</h2>
        {state.loading ? <Skeleton height={48} style={{ marginTop: 'var(--sp-3)' }} /> : !data.attention.length ? (
          <EmptyState title="All caught up">No open requests or pending approvals.</EmptyState>
        ) : (
          <ul className={styles.attention}>
            {data.attention.map(a => (
              <li key={a.id}>
                <Link to={a.to} className={styles.attnLink}>
                  <StatusBadge status={a.tone === 'danger' ? 'active' : 'pending'} label={a.tone === 'danger' ? 'Open request' : 'Pending'} />
                  <span className={styles.attnText}>{a.label}{a.meta && <span className={styles.attnMeta}>{a.meta}</span>}</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
};

export default AdminDashboard;
