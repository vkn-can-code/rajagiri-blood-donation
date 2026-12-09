import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { History as HistoryIcon, Eye } from 'lucide-react';
import { getAdminHistory, getFacultyHistory } from '../../services/historyService';
import { useAuth } from '../../hooks/useAuth';
import { PageHeader, Tabs, DataTable, EmptyState, ErrorState, Button, Modal, StatusBadge, formatDate } from '../../components/ui';
import styles from './History.module.css';

const History = () => {
  const { user } = useAuth();
  const [data, setData] = useState({ requests: [], camps: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('requests');
  const [detail, setDetail] = useState(null); // { kind, item }

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let result;
      if (user.role === 'admin' || user.role === 'super_admin') {
        result = await getAdminHistory();
      } else if (user.role === 'faculty_admin') {
        result = await getFacultyHistory();
      }
      if (result) setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load history.');
    } finally {
      setLoading(false);
    }
  }, [user.role]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const closeDetail = useCallback(() => setDetail(null), []);

  const requestRows = useMemo(() => data.requests.map(r => ({
    ...r, date: formatDate(r.createdAt), count: r.RequestResponses?.length || 0,
  })), [data.requests]);
  const campRows = useMemo(() => data.camps.map(c => ({
    ...c, date: formatDate(c.camp_date), count: c.Donations?.length || 0,
  })), [data.camps]);

  const isRequests = activeTab === 'requests';
  const columns = isRequests ? [
    { key: 'date', header: 'Date' },
    { key: 'patient_name', header: 'Patient' },
    { key: 'hospital_name', header: 'Hospital' },
    { key: 'count', header: 'Responders' },
  ] : [
    { key: 'date', header: 'Date' },
    { key: 'title', header: 'Title' },
    { key: 'location', header: 'Location' },
    { key: 'count', header: 'Donors' },
  ];

  const tabs = [
    { value: 'requests', label: 'Blood requests', count: data.requests.length },
    { value: 'camps', label: 'Donation camps', count: data.camps.length },
  ];

  const peopleSrc = detail ? (detail.kind === 'requests' ? detail.item.RequestResponses : detail.item.Donations) : null;
  const people = peopleSrc || [];

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title={user.role === 'faculty_admin' ? 'Batch participation history' : 'System history log'}
        description="Past blood requests and donation camps with who took part."
      />
      {error && <ErrorState message={error} onRetry={fetchData} />}
      <Tabs label="History type" tabs={tabs} value={activeTab} onChange={setActiveTab} />

      <DataTable
        caption={isRequests ? 'Blood request history' : 'Donation camp history'}
        columns={columns}
        rows={isRequests ? requestRows : campRows}
        loading={loading}
        searchKeys={isRequests ? ['patient_name', 'hospital_name', 'date'] : ['title', 'location', 'date']}
        pageSize={10}
        actions={item => (
          <Button size="sm" variant="secondary" aria-label={`View ${isRequests ? 'responders' : 'donors'} for ${isRequests ? item.patient_name : item.title}`}
            onClick={() => setDetail({ kind: activeTab, item })}>
            <Eye size={16} aria-hidden="true" />View
          </Button>
        )}
        empty={<EmptyState icon={HistoryIcon} title="No history yet">{isRequests ? 'Closed blood requests will appear here.' : 'Completed camps will appear here.'}</EmptyState>}
      />

      {detail && (
        <Modal
          title={detail.kind === 'requests' ? `Responders: ${detail.item.patient_name}` : `Donors: ${detail.item.title}`}
          onClose={closeDetail}
          footer={<Button variant="secondary" onClick={closeDetail}>Close</Button>}
        >
          {people.length === 0 ? (
            <p className={styles.emptyMessage}>{detail.kind === 'requests' ? 'No responders found.' : 'No donors found.'}</p>
          ) : (
            <ul className={styles.people}>
              {people.map(p => (
                <li key={p.id} className={styles.person}>
                  <div className={styles.personMain}>
                    <strong>{p.User?.name}</strong>
                    <span className={styles.sub}>{p.User?.email}</span>
                    <span className={styles.sub}>{p.User?.phone_number}</span>
                  </div>
                  <div className={styles.personSide}>
                    {detail.kind === 'requests'
                      ? <span className={styles.sub}>{formatDate(p.createdAt)}</span>
                      : <StatusBadge status={p.status} />}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Modal>
      )}
    </div>
  );
};

export default History;
