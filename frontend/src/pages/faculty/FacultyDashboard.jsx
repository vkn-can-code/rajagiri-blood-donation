// src/pages/faculty/FacultyDashboard.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Users, ClipboardList, HeartHandshake, Clock, ChevronRight } from 'lucide-react';
import { getMyClass, getPendingDonations, getWillingDonors } from '../../services/facultyService';
import { useAuth } from '../../hooks/useAuth';
import { Card, StatusBadge, EmptyState, ErrorState, Skeleton, Button, formatDate, relativeDate } from '../../components/ui';
import styles from './FacultyDashboard.module.css';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalStudents: 0, pending: 0, semester: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recent, setRecent] = useState([]);
  const [willing, setWilling] = useState([]);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [classData, pendingData, willingData] = await Promise.all([
        getMyClass(), getPendingDonations(), getWillingDonors(),
      ]);
      setStats({
        totalStudents: classData?.students?.length || 0,
        pending: pendingData?.length || 0,
        semester: classData?.batch?.current_semester || null,
      });
      setRecent((pendingData || []).slice(0, 5).map((d) => ({
        id: d.id,
        user: d.User?.name || 'Student',
        time: d.createdAt,
      })));
      setWilling(Array.isArray(willingData) ? willingData.filter(Boolean) : []);
    } catch (err) {
      setError(err.message || 'Failed to load faculty dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (!user) return <Skeleton height={160} />;
  const firstName = (user.name || '').split(' ')[0];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Welcome, {firstName}</h1>
      {error && <ErrorState message={error} onRetry={load} />}

      <section aria-label="Key figures" className={styles.kpis}>
        {loading ? [0, 1, 2].map((i) => <Card key={i}><Skeleton height={48} /></Card>) : (
          <>
            <Card className={styles.kpi}>
              <span className={styles.kpiIcon}><Users size={22} aria-hidden="true" /></span>
              <div><div className={styles.kpiValue}>{stats.totalStudents}</div><div className={styles.kpiLabel}>Class size</div></div>
            </Card>
            <Card className={styles.kpi}>
              <span className={styles.kpiIcon}><HeartHandshake size={22} aria-hidden="true" /></span>
              <div><div className={styles.kpiValue}>{willing.length}</div><div className={styles.kpiLabel}>Volunteered for requests</div></div>
            </Card>
            <Link to="/faculty_admin/pending-donations" className={styles.kpiLink}>
              <Card className={styles.kpi}>
                <span className={`${styles.kpiIcon} ${styles.warn}`}><ClipboardList size={22} aria-hidden="true" /></span>
                <div><div className={styles.kpiValue}>{stats.pending}</div><div className={styles.kpiLabel}>Pending approvals</div></div>
                <ChevronRight size={20} className={styles.chev} aria-hidden="true" />
              </Card>
            </Link>
          </>
        )}
      </section>

      <div className={styles.split}>
        <section aria-labelledby="don-h" className={styles.main}>
          <div className={styles.sectionHead}>
            <h2 id="don-h" className={styles.sectionTitle}>Donors from your class</h2>
            <Link to="/faculty_admin/my-class" className={styles.viewAll}>View class</Link>
          </div>
          <Card className={styles.listCard}>
            {loading ? (
              <div className={styles.skels}><Skeleton height={24} /><Skeleton height={24} /><Skeleton height={24} /></div>
            ) : willing.length === 0 ? (
              <EmptyState icon={HeartHandshake} title="No volunteers yet">
                No students have volunteered for blood requests yet.
              </EmptyState>
            ) : (
              <ul className={styles.list}>
                {willing.map((d, i) => (
                  <li key={d.id || i} className={styles.item}>
                    <span className={styles.group}>{d.User?.blood_group || '—'}</span>
                    <div className={styles.info}>
                      <strong>{d.User?.name || 'Unknown'}</strong>
                      <span>
                        {d.BloodRequest?.patient_name || 'Unknown patient'}
                        {d.BloodRequest?.hospital_name ? `, ${d.BloodRequest.hospital_name}` : ''}
                        {d.createdAt ? ` · ${formatDate(d.createdAt)}` : ''}
                      </span>
                      {d.User?.phone_number && <span>{d.User.phone_number}</span>}
                      {d.reason && <span className={styles.reason}>{d.reason}</span>}
                    </div>
                    <StatusBadge status={d.status === 'accepted' ? 'approved' : d.status} label={d.status ? undefined : 'Unknown'} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>

        <section aria-labelledby="act-h" className={styles.side}>
          <div className={styles.sectionHead}>
            <h2 id="act-h" className={styles.sectionTitle}>Recent activity</h2>
          </div>
          <Card className={styles.listCard}>
            {loading ? (
              <div className={styles.skels}><Skeleton height={24} /><Skeleton height={24} /></div>
            ) : recent.length === 0 ? (
              <EmptyState icon={Clock} title="No recent activity">Uploaded certificates will appear here.</EmptyState>
            ) : (
              <ul className={styles.list}>
                {recent.map((a) => (
                  <li key={a.id} className={styles.item}>
                    <div className={styles.info}>
                      <strong>{a.user}</strong>
                      <span>Uploaded a certificate · {relativeDate(a.time)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {!loading && stats.pending > 0 && (
              <div className={styles.cardFoot}>
                <Button as={Link} to="/faculty_admin/pending-donations" size="sm" variant="secondary">Review pending</Button>
              </div>
            )}
          </Card>
        </section>
      </div>
    </div>
  );
};

export default FacultyDashboard;
