import React, { useState, useEffect, useCallback } from 'react';
import { Bell, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import api from '../../services/api';
import { PageHeader, Card, EmptyState, ErrorState, Skeleton, relativeDate } from '../../components/ui';
import styles from './Notifications.module.css';

const ICONS = { success: CheckCircle2, warning: AlertTriangle };

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotifications = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await api.get('/notifications');
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to load notifications.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchNotifications(); }, [fetchNotifications]);

  const handleMarkRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (err) {
      console.error(err);
      setError('Could not mark the notification as read.');
    }
  };

  const unread = notifications.filter(n => !n.is_read).length;

  return (
    <div className={styles.pageContainer}>
      <PageHeader
        title="Notifications"
        description={isLoading ? 'Loading your notifications.' : unread ? `${unread} unread notification${unread === 1 ? '' : 's'}.` : 'You are all caught up.'}
      />
      {error && <ErrorState message={error} onRetry={fetchNotifications} />}

      {isLoading ? (
        <Card><Skeleton height={24} /><Skeleton height={24} style={{ marginTop: 'var(--sp-3)' }} /><Skeleton height={24} style={{ marginTop: 'var(--sp-3)' }} /></Card>
      ) : notifications.length === 0 ? (
        <Card><EmptyState icon={Bell} title="No notifications yet">Updates about your requests and donations will appear here.</EmptyState></Card>
      ) : (
        <ul className={styles.list}>
          {notifications.map(notif => {
            const Icon = ICONS[notif.type] || Info;
            return (
              <li key={notif.id} className={`${styles.item} ${notif.is_read ? styles.read : styles.unread} ${styles[notif.type] || ''}`}>
                <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
                <div className={styles.content}>
                  <p className={styles.message}>{notif.message}</p>
                  <span className={styles.date}>{relativeDate(notif.createdAt)}</span>
                </div>
                {notif.is_read ? <span className={styles.readLabel}>Read</span> : (
                  <button type="button" className={styles.markBtn} onClick={() => handleMarkRead(notif.id)}>
                    Mark as read<span className="sr-only">: {notif.message}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Notifications;
