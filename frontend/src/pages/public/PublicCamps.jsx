// This file is src/pages/public/PublicCamps.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { getAllCamps } from '../../services/publicService';
import styles from './PublicCamps.module.css'; 
import { Copy, MapPin, Map as MapIcon, Search, CalendarDays, Clock, ClipboardEdit } from 'lucide-react';
import { Button, Card, EmptyState, ErrorState, Skeleton, Tabs } from '../../components/ui';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../hooks/useAuth';
import RegistrationModal from '../../components/camps/RegistrationModal';

const PublicCamps = () => {
  const [allCamps, setAllCamps] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState('upcoming'); 
  const [selectedCamp, setSelectedCamp] = useState(null);

  const { user } = useAuth();
  const toast = useToast();

  const fetchCamps = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getAllCamps();
      setAllCamps(data); 
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCamps();
  }, [fetchCamps]);

  // Separate camps
  const { upcomingCamps, pastCamps } = useMemo(() => {
    const now = new Date();
    const upcoming = [];
    const past = [];
    
    const sortedCamps = [...allCamps].sort((a, b) => new Date(b.camp_date) - new Date(a.camp_date));
    
    sortedCamps.forEach(camp => {
      if (new Date(camp.camp_date) < now) {
        past.push(camp);
      } else {
        upcoming.push(camp);
      }
    });
    
    return { upcomingCamps: upcoming.reverse(), pastCamps: past };
  }, [allCamps]);

  // Filter
  const filteredList = useMemo(() => {
    const listToFilter = view === 'upcoming' ? upcomingCamps : pastCamps;
    const term = searchTerm.toLowerCase();
    if (!term) return listToFilter;
    
    return listToFilter.filter(camp =>
      camp.title.toLowerCase().includes(term) ||
      camp.location.toLowerCase().includes(term) ||
      (camp.address && camp.address.toLowerCase().includes(term))
    );
  }, [upcomingCamps, pastCamps, view, searchTerm]);

  const getGoogleMapsUrl = (camp) => {
    if (camp.google_maps_link) {
      return camp.google_maps_link;
    }
    if (camp.latitude && camp.longitude) {
        return `https://www.google.com/maps/search/?api=1&query=${camp.latitude},${camp.longitude}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(camp.location)}`;
  };

  const handleCopyLink = (e, camp) => {
    e.stopPropagation();
    e.preventDefault();
    const url = getGoogleMapsUrl(camp);
    navigator.clipboard.writeText(url)
      .then(() => toast.success('Google Maps link copied to clipboard.'))
      .catch(() => toast.error('Failed to copy link.'));
  };
  
  const tabs = [
    { value: 'upcoming', label: 'Upcoming', count: upcomingCamps.length },
    { value: 'past', label: 'Past', count: pastCamps.length },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}><CalendarDays size={28} aria-hidden="true" />Donation camps</h1>
        <p className={styles.sub}>Find upcoming camps near you, or browse past life-saving events.</p>
      </section>

      <div className={styles.controls}>
        <Tabs tabs={tabs} value={view} onChange={setView} label="Camp timing" />
        <div className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label="Search camps by title, location or address"
            placeholder="Search title, location or address" value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {error && <ErrorState message={error} onRetry={fetchCamps} />}

      {isLoading ? (
        <div className={styles.grid} aria-busy="true">
          {[0, 1, 2].map(i => <Card key={i} className={styles.card}><Skeleton height={56} /><Skeleton /><Skeleton width="70%" /><Skeleton height={44} /></Card>)}
        </div>
      ) : filteredList.length === 0 ? (
        <EmptyState icon={MapIcon} title={`No ${view} camps found`}
          action={view === 'upcoming' ? <Button variant="secondary" onClick={() => setView('past')}>See past camps</Button> : null}>
          There are no scheduled camps matching your criteria.
        </EmptyState>
      ) : (
        <ul className={styles.grid} aria-label={`${view} camps`}>
          {filteredList.map((camp) => {
            const d = new Date(camp.camp_date);
            return (
              <li key={camp.id} className={styles.item}>
                <Card className={styles.card}>
                  <div className={styles.head}>
                    <div className={styles.dateBlock} aria-hidden="true">
                      <span className={styles.month}>{d.toLocaleString('en-IN', { month: 'short' })}</span>
                      <span className={styles.day}>{d.getDate()}</span>
                    </div>
                    <div className={styles.headInfo}>
                      <h3 className={styles.campTitle}>{camp.title}</h3>
                      <p className={styles.line}><Clock size={14} aria-hidden="true" />
                        <time dateTime={d.toISOString()}>{d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</time>
                      </p>
                    </div>
                  </div>
                  <p className={styles.location}>
                    <MapPin size={18} aria-hidden="true" />
                    <span><strong>{camp.location}</strong><span className={styles.address}>{camp.address || 'No address provided'}</span></span>
                  </p>
                  <div className={styles.actions}>
                    <Button as="a" variant="secondary" size="sm" href={getGoogleMapsUrl(camp)} target="_blank" rel="noopener noreferrer">
                      <MapIcon size={16} aria-hidden="true" />Open in Maps<span className="sr-only"> (opens in new tab)</span>
                    </Button>
                    <Button variant="secondary" size="sm" onClick={(e) => handleCopyLink(e, camp)} aria-label={`Copy map link for ${camp.title}`}>
                      <Copy size={16} aria-hidden="true" />Copy link
                    </Button>
                  </div>
                  {view === 'upcoming' && user && (
                    <Button block onClick={() => setSelectedCamp(camp)}><ClipboardEdit size={18} aria-hidden="true" />Register</Button>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      {selectedCamp && (
        <RegistrationModal camp={selectedCamp} onClose={() => setSelectedCamp(null)} onSuccess={() => {}} />
      )}
    </div>
  );
};

export default PublicCamps;
