import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CalendarClock, Clock, Droplet, MapPin, FileText } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { getMyDonations } from '../../services/studentService';
import { getAllOpenRequests } from '../../services/publicService';
import {
  Button, Card, StatCard, StatusBadge, EmptyState, ErrorState, Skeleton, formatDate,
} from '../../components/ui';
import styles from './StudentDashboard.module.css';

const COOLDOWN_DAYS = 90;
const DAY = 86400000;

const StudentDashboard = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);
      const data = await getMyDonations();
      setDonations([...data].sort((a, b) => new Date(b.donation_date) - new Date(a.donation_date)));
    } catch (err) {
      setError(String(err?.message || err || 'Failed to fetch donation history.'));
    } finally {
      setIsLoading(false);
    }
    try {
      setRequests(await getAllOpenRequests());
    } catch {
      setRequests([]); // urgent strip is optional; hide on failure
    }
  }, []);

  useEffect(() => {
    if (user) load(); else setIsLoading(false);
  }, [user, load]);

  const { approvedCount, pendingCount, lastDonationDate, nextEligibilityDate, isEligible, progress } = useMemo(() => {
    const approved = donations.filter(d => d.status === 'approved');
    const pending = donations.filter(d => d.status === 'pending');
    let last = null, next = null, eligible = true, pct = 100;
    if (approved.length > 0) {
      last = new Date(approved[0].donation_date);
      next = new Date(last);
      next.setDate(last.getDate() + COOLDOWN_DAYS);
      eligible = new Date() > next;
      pct = Math.min(100, Math.max(0, Math.round(((Date.now() - last.getTime()) / DAY / COOLDOWN_DAYS) * 100)));
    }
    return { approvedCount: approved.length, pendingCount: pending.length, lastDonationDate: last, nextEligibilityDate: next, isEligible: eligible, progress: pct };
  }, [donations]);

  const urgent = useMemo(() => {
    const bg = user?.blood_group;
    const sorted = [...requests].sort((a, b) => (b.required_blood_group === bg) - (a.required_blood_group === bg));
    return sorted.slice(0, 3);
  }, [requests, user]);

  if (!user) return <Skeleton height={160} />;

  const firstName = (user.name || '').split(' ')[0];
  const recent = donations.slice(0, 3);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Welcome back, {firstName}</h1>

      {error && <ErrorState message={error} onRetry={load} />}

      {isLoading ? (
        <>
          <Card><Skeleton height={96} /></Card>
          <div className={styles.stats}><Card><Skeleton height={44} /></Card><Card><Skeleton height={44} /></Card></div>
        </>
      ) : (
        <>
          <section aria-label="Donation eligibility" className={`${styles.hero} ${isEligible ? styles.heroOk : styles.heroWait}`}>
            <div className={styles.heroMain}>
              <span className={styles.heroIcon}>{isEligible ? <CheckCircle2 size={28} aria-hidden="true" /> : <CalendarClock size={28} aria-hidden="true" />}</span>
              <div>
                <h2 className={styles.heroTitle}>
                  {isEligible ? 'You can donate now' : `Eligible again on ${formatDate(nextEligibilityDate)}`}
                </h2>
                {lastDonationDate && <p className={styles.heroSub}>Last donation: {formatDate(lastDonationDate)}</p>}
              </div>
            </div>
            {isEligible ? (
              <Button as={Link} to="/camps">Find a camp</Button>
            ) : (
              <div className={styles.progressWrap}>
                <div className={styles.progress} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Days elapsed since last donation">
                  <span style={{ width: `${progress}%` }} />
                </div>
                <span className={styles.progressText}>{progress}% of the {COOLDOWN_DAYS}-day gap complete</span>
              </div>
            )}
          </section>

          <div className={styles.stats}>
            <StatCard value={approvedCount} label="Approved donations" icon={CheckCircle2} />
            <StatCard value={pendingCount} label="Pending approval" icon={Clock} />
          </div>
        </>
      )}

      {urgent.length > 0 && (
        <section aria-labelledby="urgent-h">
          <div className={styles.sectionHead}>
            <h2 id="urgent-h" className={styles.sectionTitle}>Urgent requests</h2>
            <Link to="/requests" className={styles.viewAll}>View all</Link>
          </div>
          <ul className={styles.urgentList}>
            {urgent.map(req => (
              <li key={req.id} className={styles.urgentItem}>
                <span className={styles.group}>{req.required_blood_group}</span>
                <div className={styles.urgentInfo}>
                  <strong><MapPin size={14} aria-hidden="true" /> {req.hospital_name}</strong>
                  <span><Droplet size={14} aria-hidden="true" /> {req.units_required} unit{req.units_required === 1 ? '' : 's'} needed</span>
                </div>
                <Button as={Link} to={`/requests/${req.id}/respond`} size="sm">Respond</Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="recent-h">
        <div className={styles.sectionHead}>
          <h2 id="recent-h" className={styles.sectionTitle}>Recent donations</h2>
          <Link to="/student/my-donations" className={styles.viewAll}>View all</Link>
        </div>
        <Card className={styles.recentCard}>
          {isLoading ? (
            <div className={styles.skels}><Skeleton height={24} /><Skeleton height={24} /><Skeleton height={24} /></div>
          ) : recent.length === 0 ? (
            <EmptyState icon={FileText} title="No donations yet"
              action={<Button as={Link} to="/student/my-donations">Upload your first certificate</Button>}>
              Upload a donation certificate to start tracking your donations.
            </EmptyState>
          ) : (
            <ul className={styles.recentList}>
              {recent.map(d => (
                <li key={d.id} className={styles.recentItem}>
                  <span className={styles.recentDate}>{formatDate(d.donation_date)}</span>
                  <StatusBadge status={d.status} />
                  {d.certificate_url && (
                    <a href={d.certificate_url} target="_blank" rel="noopener noreferrer" className={styles.link}>View file</a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>
    </div>
  );
};

export default StudentDashboard;
