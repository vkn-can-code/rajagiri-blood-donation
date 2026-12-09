import React, { useState, useEffect, useCallback } from 'react';
import { Mail } from 'lucide-react';
import { getSystemSettings, updateSystemSetting } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, Card, ErrorState, Skeleton, StatusBadge, formatDate } from '../../components/ui';
import styles from './Settings.module.css';

const Settings = () => {
  const toast = useToast();
  const confirm = useConfirm();
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getSystemSettings();
      const settingsObj = {};
      data.settings.forEach(s => { settingsObj[s.key] = s; });
      if (!settingsObj['mailing_enabled']) {
        settingsObj['mailing_enabled'] = { key: 'mailing_enabled', value: 'true', type: 'boolean' };
      }
      setSettings(settingsObj);
    } catch (err) {
      setError('Failed to load system settings.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  const handleToggle = async (key, currentValue) => {
    const turningOff = currentValue === 'true';
    if (turningOff) {
      const ok = await confirm({
        title: 'Stop all outgoing email?',
        message: 'Requests, reports and notifications will not be delivered until email is turned back on. They are logged as stopped.',
        confirmText: 'Stop email',
        type: 'danger',
      });
      if (!ok) return;
    }
    try {
      setSaving(true);
      const newValue = turningOff ? 'false' : 'true';
      await updateSystemSetting(key, newValue, 'boolean');
      setSettings(prev => ({ ...prev, [key]: { ...prev[key], value: newValue, updatedAt: new Date().toISOString() } }));
      toast.success(turningOff ? 'Global email system stopped.' : 'Global email system is active.', 'Settings saved');
    } catch (err) {
      toast.error('Failed to update setting.', 'Save failed');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const mailing = settings['mailing_enabled'];
  const isMailingEnabled = mailing?.value === 'true';

  return (
    <div className={styles.pageContainer}>
      <PageHeader title="System settings" description="Configure global application behaviour and features." />
      {error && <ErrorState message={error} onRetry={fetchSettings} />}

      {loading ? (
        <Card><Skeleton height={96} /></Card>
      ) : mailing && (
        <Card as="section" aria-labelledby="set-mail">
          <div className={styles.cardHeader}>
            <span className={styles.icon}><Mail size={22} aria-hidden="true" /></span>
            <div>
              <h2 id="set-mail" className={styles.cardTitle}>Global email system</h2>
              <p className={styles.desc}>Enable or disable all outgoing emails across the application.</p>
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.rowText}>
              <span id="set-mail-lbl" className={styles.rowLabel}>
                Outgoing email <StatusBadge status={isMailingEnabled ? 'active' : 'closed'} label={isMailingEnabled ? 'Active' : 'Stopped'} />
              </span>
              <p className={styles.desc}>When stopped, all email dispatches are intercepted and logged as <code>stopped</code> in the database.</p>
              {mailing.updatedAt && <p className={styles.meta}>Last saved {formatDate(mailing.updatedAt)}</p>}
            </div>
            <button type="button" role="switch" aria-checked={isMailingEnabled} aria-labelledby="set-mail-lbl"
              disabled={saving}
              className={`${styles.switch} ${isMailingEnabled ? styles.on : ''}`}
              onClick={() => handleToggle('mailing_enabled', mailing.value)}>
              <span className={styles.knob} />
            </button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Settings;
