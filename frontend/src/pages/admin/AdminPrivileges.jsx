import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { PageHeader, Card, EmptyState, ErrorState, Skeleton } from '../../components/ui';
import styles from './AdminPrivileges.module.css';

const PERMS = [
  { key: 'manage_users', label: 'User management' },
  { key: 'manage_batches', label: 'Batch management' },
  { key: 'manage_requests', label: 'Request management' },
  { key: 'manage_camps', label: 'Camp management' },
];

const AdminPrivileges = () => {
  const toast = useToast();
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pending, setPending] = useState({}); // adminId -> true while saving
  const [saved, setSaved] = useState({}); // adminId -> true after save
  const timers = useRef({});

  const fetchAdmins = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get('/admin/admins');
      setAdmins(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to load admins.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdmins();
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, [fetchAdmins]);

  const togglePermission = async (adminId, permKey) => {
    const admin = admins.find(a => a.id === adminId);
    const currentVal = admin.permissions ? admin.permissions[permKey] : false;
    const newPermissions = { ...admin.permissions, [permKey]: !currentVal };
    setPending(p => ({ ...p, [adminId]: true }));
    setSaved(s => ({ ...s, [adminId]: false }));
    try {
      await api.put(`/admin/admins/${adminId}/permissions`, { permissions: newPermissions });
      setAdmins(prev => prev.map(a => a.id === adminId ? { ...a, permissions: newPermissions } : a));
      setSaved(s => ({ ...s, [adminId]: true }));
      clearTimeout(timers.current[adminId]);
      timers.current[adminId] = setTimeout(() => setSaved(s => ({ ...s, [adminId]: false })), 3000);
    } catch (err) {
      toast.error('Failed to update permission.', 'Update failed');
    } finally {
      setPending(p => ({ ...p, [adminId]: false }));
    }
  };

  return (
    <div className={styles.page}>
      <PageHeader title="Admin privileges" description="Choose which areas each admin can manage. Changes save immediately." />
      {error && <ErrorState message={error} onRetry={fetchAdmins} />}
      {loading ? (
        <Card><Skeleton height={120} /></Card>
      ) : !admins.length && !error ? (
        <Card><EmptyState icon={ShieldCheck} title="No other admins">Admin accounts appear here once created in User management.</EmptyState></Card>
      ) : (
        <ul className={styles.list}>
          {admins.map(admin => (
            <li key={admin.id}>
              <Card as="section" aria-labelledby={`adm-${admin.id}`}>
                <div className={styles.head}>
                  <div className={styles.who}>
                    <h2 id={`adm-${admin.id}`} className={styles.name}>{admin.name}</h2>
                    <div className={styles.email}>{admin.email}</div>
                  </div>
                  <span className={styles.saved} role="status">
                    {pending[admin.id] ? 'Saving…' : saved[admin.id] ? <><Check size={14} aria-hidden="true" />Saved</> : ''}
                  </span>
                </div>
                <ul className={styles.matrix}>
                  {PERMS.map(p => {
                    const on = !!admin.permissions?.[p.key];
                    return (
                      <li key={p.key} className={styles.row}>
                        <span id={`lbl-${admin.id}-${p.key}`} className={styles.permLabel}>{p.label}</span>
                        <span className={styles.state}>{on ? 'Allowed' : 'Locked'}</span>
                        <button type="button" role="switch" aria-checked={on}
                          aria-labelledby={`lbl-${admin.id}-${p.key}`}
                          disabled={!!pending[admin.id]}
                          className={`${styles.switch} ${on ? styles.on : ''}`}
                          onClick={() => togglePermission(admin.id, p.key)}>
                          <span className={styles.knob} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminPrivileges;
