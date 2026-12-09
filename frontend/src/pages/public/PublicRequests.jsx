import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Droplet, MapPin, Clock, Heart } from 'lucide-react';
import { getAllOpenRequests } from '../../services/publicService';
import { useAuth } from '../../hooks/useAuth';
import { Button, Card, EmptyState, ErrorState, Skeleton, relativeDate } from '../../components/ui';
import styles from './PublicRequests.module.css';

const GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const DAY = 86400000;

const PublicRequests = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [groups, setGroups] = useState([]);
  const [sort, setSort] = useState('newest');
  const { isAuthenticated } = useAuth();

  const fetchRequests = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setRequests(await getAllOpenRequests());
    } catch (err) {
      setError(err.message || 'Failed to load requests.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  const toggleGroup = (g) => setGroups(prev => (prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]));
  const clearFilters = () => { setSearchTerm(''); setGroups([]); };
  const hasFilters = searchTerm || groups.length > 0;

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const list = requests.filter(req =>
      (!groups.length || groups.includes(req.required_blood_group)) &&
      (!term ||
        (req.hospital_name || '').toLowerCase().includes(term) ||
        (req.patient_name || '').toLowerCase().includes(term) ||
        (req.required_blood_group || '').toLowerCase().includes(term))
    );
    const by = {
      newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      units: (a, b) => (b.units_required || 0) - (a.units_required || 0),
      group: (a, b) => String(a.required_blood_group).localeCompare(String(b.required_blood_group)),
    }[sort];
    return [...list].sort(by);
  }, [requests, searchTerm, groups, sort]);

  const isUrgent = (req) => {
    const d = req.required_date ? new Date(req.required_date) : null;
    if (d && !isNaN(d)) return d.getTime() - Date.now() < DAY * 2;
    return false;
  };

  const getGoogleMapsUrl = (req) =>
    req.google_maps_link || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(req.hospital_name)}`;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Blood requests</h1>
        <span className={styles.chip}><Heart size={14} aria-hidden="true" />
          {isLoading ? 'Loading' : `${requests.length} active ${requests.length === 1 ? 'need' : 'needs'}`}
        </span>
        <p className={styles.sub}>Local hospitals need your help. Pick a request you can fulfil.</p>
      </section>

      <div className={styles.filters}>
        <div className={styles.searchRow}>
          <div className={styles.search}>
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Search requests by hospital, patient or blood group"
              placeholder="Search hospital, patient or group" value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <label className={styles.sortLabel}>
            <span>Sort by</span>
            <select className={styles.sort} value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest first</option>
              <option value="units">Most units needed</option>
              <option value="group">Blood group</option>
            </select>
          </label>
        </div>
        <div role="group" aria-label="Filter by blood group" className={styles.chips}>
          {GROUPS.map(g => (
            <button key={g} type="button" className={styles.groupChip} aria-pressed={groups.includes(g)}
              onClick={() => toggleGroup(g)}>{g}</button>
          ))}
        </div>
      </div>

      {error && <ErrorState message={error} onRetry={fetchRequests} />}

      {isLoading ? (
        <div className={styles.grid} aria-busy="true">
          {[0, 1, 2].map(i => (
            <Card key={i} className={styles.card}>
              <Skeleton width={64} height={40} /><Skeleton height={20} /><Skeleton width="60%" height={16} /><Skeleton height={44} />
            </Card>
          ))}
        </div>
      ) : !error && filtered.length === 0 ? (
        <EmptyState icon={Droplet} title="No requests match your filters"
          action={hasFilters ? <Button variant="secondary" onClick={clearFilters}>Clear filters</Button> : null}>
          {hasFilters ? 'Try a different search or blood group.' : 'There are no active requests right now.'}
        </EmptyState>
      ) : (
        <ul className={styles.grid} aria-label="Blood requests">
          {filtered.map(req => (
            <li key={req.id} className={styles.item}>
              <Card className={`${styles.card} ${isUrgent(req) ? styles.urgent : ''}`}>
                <div className={styles.top}>
                  <span className={styles.bloodBadge} aria-label={`Blood group ${req.required_blood_group}`}>{req.required_blood_group}</span>
                  <div className={styles.meta}>
                    {isUrgent(req) && <span className={styles.urgentTag}>Urgent</span>}
                    <span className={styles.metaLine}><Clock size={14} aria-hidden="true" />{relativeDate(req.createdAt)}</span>
                  </div>
                </div>
                <h3 className={styles.hospital}>{req.hospital_name}</h3>
                <p className={styles.units}>{req.units_required} {Number(req.units_required) === 1 ? 'unit' : 'units'} needed</p>
                <a className={styles.mapLink} href={getGoogleMapsUrl(req)} target="_blank" rel="noopener noreferrer">
                  <MapPin size={16} aria-hidden="true" />View on map<span className="sr-only"> (opens in new tab)</span>
                </a>
                {isAuthenticated ? (
                  <Button as={Link} to={`/requests/${req.id}/respond`} block>Respond</Button>
                ) : (
                  <Button as={Link} to="/login" block>Log in to respond</Button>
                )}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PublicRequests;
