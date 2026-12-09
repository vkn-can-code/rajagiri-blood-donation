// src/pages/admin/CampDataEntry.jsx
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  getCampById,
  getCampDonations,
  getCampRegistrations,
  searchUsers,
  recordCampDonation,
} from '../../services/adminService';
import { Button, Field, StatusBadge, Tabs, DataTable, EmptyState, ErrorState, Skeleton, PageHeader, formatDate } from '../../components/ui';
import { useToast } from '../../context/ToastContext';
import styles from './CampDataEntry.module.css';

const todayISO = () => new Date().toISOString().split('T')[0];
const blankEntry = () => ({ donate: false, date: todayISO(), units: '1', notes: '' });

// ── Walk-in donor search ─────────────────────────────────────
function DonorSearchBar({ onSelect, disabled }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onOutside);
    return () => { document.removeEventListener('mousedown', onOutside); clearTimeout(timerRef.current); };
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(timerRef.current);
    if (val.length < 2) { setResults([]); setOpen(false); return; }
    timerRef.current = setTimeout(async () => {
      setLoading(true);
      try { setResults(await searchUsers(val)); setOpen(true); }
      catch { setResults([]); }
      finally { setLoading(false); }
    }, 280);
  };

  const pick = (u) => { onSelect(u); setQuery(''); setResults([]); setOpen(false); };

  return (
    <div className={styles.searchWrap} ref={wrapRef}>
      <label htmlFor="donor-search-input" className={styles.searchLabel}>Add walk-in donor</label>
      <div className={styles.searchBox}>
        <Search size={18} aria-hidden="true" />
        <input id="donor-search-input" type="search" placeholder="Search by name, email or phone" value={query}
          onChange={handleChange} autoComplete="off" disabled={disabled} />
      </div>
      {loading && <p className={styles.hint} role="status">Searching...</p>}
      {open && !loading && (
        <ul className={styles.dropdown}>
          {results.length === 0 && <li className={styles.noResult}>No matching users found</li>}
          {results.map((u) => (
            <li key={u.id}>
              <button type="button" className={styles.dropItem} onClick={() => pick(u)}>
                <span className={styles.dropName}>{u.name}</span>
                <span className={styles.dropSub}>{u.email}{u.phone_number ? ` · ${u.phone_number}` : ''}</span>
                {u.blood_group && <span className={styles.bg}>{u.blood_group}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
const CampDataEntry = () => {
  const { id: campId } = useParams();
  const toast = useToast();

  const [camp, setCamp] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [donations, setDonations] = useState([]);
  const [walkIns, setWalkIns] = useState([]);
  const [entries, setEntries] = useState({}); // user_id -> {donate,date,units,notes}
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('entry');
  const [filterText, setFilterText] = useState('');

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError('');
      const [campData, regsData, donsData] = await Promise.all([
        getCampById(campId), getCampRegistrations(campId), getCampDonations(campId),
      ]);
      setCamp(campData);
      setRegistrations(regsData);
      setDonations(donsData);
    } catch (err) {
      setError(err.message || 'Failed to load data.');
    } finally {
      setIsLoading(false);
    }
  }, [campId]);

  useEffect(() => { loadData(); }, [loadData]);

  const donatedIds = useMemo(() => new Set(donations.map(d => d.user_id || d.User?.id)), [donations]);

  // Entry rows: registrations + walk-ins
  const people = useMemo(() => {
    const regs = registrations.filter(r => r.User).map(r => ({
      id: r.user_id ?? r.User.id, user: r.User, status: r.status, walkIn: false,
    }));
    const ids = new Set(regs.map(p => p.id));
    const extra = walkIns.filter(u => !ids.has(u.id)).map(u => ({ id: u.id, user: u, status: 'walk-in', walkIn: true }));
    return [...regs, ...extra];
  }, [registrations, walkIns]);

  const filtered = useMemo(() => {
    const t = filterText.trim().toLowerCase();
    if (!t) return people;
    return people.filter(p => [p.user.name, p.user.email, p.user.phone_number].some(v => String(v || '').toLowerCase().includes(t)));
  }, [people, filterText]);

  const entryOf = (id) => entries[id] || blankEntry();
  const setEntry = (id, patch) => setEntries(prev => ({ ...prev, [id]: { ...(prev[id] || blankEntry()), ...patch } }));

  const dirtyIds = people.filter(p => !donatedIds.has(p.id) && entries[p.id]?.donate).map(p => p.id);
  const dirty = dirtyIds.length;

  const addWalkIn = (u) => {
    setWalkIns(prev => (prev.some(x => x.id === u.id) ? prev : [...prev, u]));
    setEntry(u.id, { donate: true });
  };

  const handleSave = async () => {
    setIsSaving(true);
    let saved = 0;
    for (const id of dirtyIds) {
      const e = entryOf(id);
      try {
        const result = await recordCampDonation(campId, {
          user_id: id,
          donation_date: e.date,
          blood_units: e.units ? Number(e.units) : undefined,
          notes: e.notes.trim() || undefined,
        });
        setDonations(prev => [result.donation, ...prev]);
        setEntries(prev => { const n = { ...prev }; delete n[id]; return n; });
        saved += 1;
      } catch (err) {
        const p = people.find(x => x.id === id);
        toast.error(err.message || 'Failed to record donation.', `Could not save ${p?.user.name || 'donor'}`);
      }
    }
    if (saved) toast.success(`${saved} donation${saved > 1 ? 's' : ''} recorded.`);
    setIsSaving(false);
  };

  // Warn on leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return undefined;
    const h = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  if (isLoading) {
    return <div className={styles.page} aria-busy="true"><Skeleton height={32} width="40%" /><Skeleton height={240} style={{ marginTop: 16 }} /></div>;
  }
  if (error && !camp) return <div className={styles.page}><ErrorState message={error} onRetry={loadData} /></div>;

  const donRows = donations.map(d => ({
    ...d,
    name: d.User?.name || '—',
    contact: [d.User?.email, d.User?.phone_number].filter(Boolean).join(' · ') || '—',
    group: d.User?.blood_group || '—',
    date: formatDate(d.donation_date),
    source: d.certificate_url === 'camp_entry' ? 'Camp entry' : 'Self upload',
  }));
  const donColumns = [
    { key: 'name', header: 'Donor' },
    { key: 'contact', header: 'Contact' },
    { key: 'group', header: 'Group' },
    { key: 'date', header: 'Donation date' },
    { key: 'source', header: 'Source' },
  ];

  const tabs = [
    { value: 'entry', label: 'Data entry', count: people.length },
    { value: 'donations', label: 'Recorded donations', count: donations.length },
  ];

  return (
    <div className={styles.page}>
      <Link to={`/admin/camps/${campId}`} className={styles.back}>&larr; Back to camp details</Link>
      <PageHeader title={camp?.title || 'Camp data entry'}
        description={`${formatDate(camp?.camp_date)} · ${camp?.location || ''} · ${registrations.length} registered, ${donations.length} donated`} />
      {error && <ErrorState message={error} />}

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Data entry sections" />

      {tab === 'donations' ? (
        <DataTable columns={donColumns} rows={donRows} caption="Recorded donations" searchKeys={['name', 'contact', 'group']}
          empty={<EmptyState title="No donations recorded yet">Use the data entry tab to record the first donation.</EmptyState>} />
      ) : (
        <>
          <div className={styles.tools}>
            <div className={styles.filter}>
              <Field label="Filter participants" type="search" value={filterText} onChange={e => setFilterText(e.target.value)} placeholder="Name, email or phone" />
            </div>
            <DonorSearchBar onSelect={addWalkIn} disabled={isSaving} />
          </div>

          <div className={styles.scroller} tabIndex={0} role="region" aria-label="Donation entry table, scrollable">
            {filtered.length === 0 ? (
              <EmptyState title="No participants found">{filterText ? 'Try a different search term.' : 'No one has registered for this camp yet.'}</EmptyState>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col" className={styles.stickyCol}>Participant</th>
                    <th scope="col">Group</th>
                    <th scope="col">Registration</th>
                    <th scope="col">Donated</th>
                    <th scope="col">Date</th>
                    <th scope="col">Units</th>
                    <th scope="col">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => {
                    const done = donatedIds.has(p.id);
                    const e = entryOf(p.id);
                    const n = p.user.name;
                    return (
                      <tr key={p.id} className={done ? styles.done : e.donate ? styles.changed : ''}>
                        <th scope="row" className={styles.stickyCol}>
                          <span className={styles.name}>{n}</span>
                          <span className={styles.sub}>{p.user.email}</span>
                          {p.user.phone_number && <a className={styles.sub} href={`tel:${p.user.phone_number}`}>{p.user.phone_number}</a>}
                        </th>
                        <td>{p.user.blood_group ? <span className={styles.bg}>{p.user.blood_group}</span> : '—'}</td>
                        <td><StatusBadge status={p.status === 'auto_rejected' ? 'rejected' : p.status} label={p.status === 'auto_rejected' ? 'Auto rejected' : p.status === 'walk-in' ? 'Walk-in' : undefined} /></td>
                        <td>
                          {done ? <StatusBadge status="approved" label="Recorded" /> : (
                            <label className={styles.check}>
                              <input type="checkbox" checked={e.donate} onChange={ev => setEntry(p.id, { donate: ev.target.checked })} />
                              <span className="sr-only">Mark {n} as donated</span>
                            </label>
                          )}
                        </td>
                        <td><input type="date" className={styles.cell} aria-label={`Donation date for ${n}`} value={e.date} max={todayISO()} disabled={done || !e.donate} onChange={ev => setEntry(p.id, { date: ev.target.value })} /></td>
                        <td>
                          <select className={styles.cell} aria-label={`Blood units for ${n}`} value={e.units} disabled={done || !e.donate} onChange={ev => setEntry(p.id, { units: ev.target.value })}>
                            {[1, 2, 3, 4, 5, 6].map(u => <option key={u} value={String(u)}>{u}</option>)}
                          </select>
                        </td>
                        <td><input type="text" className={`${styles.cell} ${styles.notes}`} aria-label={`Notes for ${n}`} value={e.notes} placeholder="Remarks" disabled={done || !e.donate} onChange={ev => setEntry(p.id, { notes: ev.target.value })} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div className={styles.footer}>
            <span className={`${styles.unsaved} ${dirty ? styles.unsavedOn : ''}`} role="status">
              {dirty ? `${dirty} unsaved ${dirty === 1 ? 'entry' : 'entries'}` : 'All changes saved'}
            </span>
            {dirty > 0 && (
              <Button variant="secondary" onClick={() => setEntries({})} disabled={isSaving}><X size={16} aria-hidden="true" />Discard</Button>
            )}
            <Button onClick={handleSave} loading={isSaving} disabled={!dirty}>Save donation records</Button>
          </div>
        </>
      )}
    </div>
  );
};

export default CampDataEntry;
