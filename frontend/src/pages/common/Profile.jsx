// src/pages/common/Profile.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Droplet, Award } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import { Card, Button, Field, ErrorState, Skeleton, PageHeader, roleLabel, initials } from '../../components/ui';
import styles from './Profile.module.css';

const MIN_PASSWORD = 6;
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const FIELDS = ['name', 'phone_number', 'blood_group', 'height', 'weight', 'gender', 'address', 'student_id'];

const fromUser = (user) => ({
  name: user.name || '',
  phone_number: user.phone_number || '',
  blood_group: user.blood_group || '',
  height: user.height || '',
  weight: user.weight || '',
  gender: user.gender || '',
  address: user.address || '',
  student_id: user.student_id || '',
});

const saveProfile = async (payload) => {
  const token = localStorage.getItem('token');
  const response = await fetch('/api/users/me', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to update profile');
  return data;
};

const Profile = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState('');

  useEffect(() => { if (user) setForm(fromUser(user)); }, [user]);

  const original = useMemo(() => (user ? fromUser(user) : null), [user]);
  const dirty = !!form && !!original && FIELDS.some((k) => String(form[k]) !== String(original[k]));

  if (!user || !form) return <div className={styles.page}><Skeleton height={120} /><Skeleton height={240} /></div>;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const finish = (msg) => {
    toast.success(msg);
    // Refresh the auth user from the server
    setTimeout(() => window.location.reload(), 1200);
  };

  const onSave = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) { setError('Name is required.'); return; }
    setSaving(true);
    try {
      await saveProfile({ ...form, password: '' });
      finish('Profile updated');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const onCancel = () => { setForm(original); setError(''); };

  const rules = [
    { label: `At least ${MIN_PASSWORD} characters`, ok: password.length >= MIN_PASSWORD },
    { label: 'Both passwords match', ok: password.length > 0 && password === confirm },
  ];
  const pwValid = rules.every((r) => r.ok);

  const onPassword = async (e) => {
    e.preventDefault();
    setPwError('');
    if (!pwValid) { setPwError('Meet all password rules before saving.'); return; }
    setPwSaving(true);
    try {
      await saveProfile({ ...original, password });
      setPassword(''); setConfirm('');
      toast.success('Password updated');
    } catch (err) {
      setPwError(err.message);
    } finally {
      setPwSaving(false);
    }
  };

  const batchName = user.StudentBatch?.batch_name;
  const department = user.StudentBatch?.department || user.department?.name || user.department;
  const showBatch = !!(batchName || (department && typeof department === 'string'));

  return (
    <div className={styles.page}>
      <PageHeader title="My profile" />

      <Card className={styles.header}>
        <span className={styles.avatar} aria-hidden="true">{initials(user.name)}</span>
        <div className={styles.headInfo}>
          <h2 className={styles.name}>{user.name}</h2>
          <p className={styles.meta}>{roleLabel(user.role)}</p>
          <p className={styles.email}>{user.email}</p>
          {((user.badges && user.badges.length > 0) || user.has_donated) && (
            <ul className={styles.badges} aria-label="Badges">
              {user.badges && user.badges.map((b, i) => (
                <li key={i} className={styles.badge}><Award size={14} aria-hidden="true" />{b}</li>
              ))}
              {user.has_donated && <li className={`${styles.badge} ${styles.donor}`}><Droplet size={14} aria-hidden="true" />Donor</li>}
            </ul>
          )}
        </div>
      </Card>

      <Card as="section" aria-labelledby="pd-h" className={styles.card}>
        <h2 id="pd-h" className={styles.cardTitle}>Personal details</h2>
        <form onSubmit={onSave} noValidate className={styles.form}>
          {error && <ErrorState message={error} />}
          <Field label="Name" required name="name" autoComplete="name" value={form.name} onChange={set('name')} />
          <div className={styles.grid}>
            <Field label="Email" type="email" value={user.email || ''} readOnly hint="Email cannot be changed here." />
            <Field label="Phone" type="tel" name="phone_number" autoComplete="tel" value={form.phone_number} onChange={set('phone_number')} />
            <Field as="select" label="Blood group" name="blood_group" value={form.blood_group} onChange={set('blood_group')}>
              <option value="">Select</option>
              {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
            </Field>
            <Field as="select" label="Gender" name="gender" value={form.gender} onChange={set('gender')}>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Field>
            <Field label="Height (cm)" type="number" inputMode="numeric" name="height" value={form.height} onChange={set('height')} />
            <Field label="Weight (kg)" type="number" inputMode="numeric" name="weight" value={form.weight} onChange={set('weight')} />
            <Field label="Student ID" name="student_id" value={form.student_id} onChange={set('student_id')} />
          </div>
          <Field as="textarea" label="Address" name="address" rows={3} value={form.address} onChange={set('address')} />
          {dirty && (
            <div className={styles.actions}>
              <Button type="submit" loading={saving}>{saving ? 'Saving…' : 'Save changes'}</Button>
              <Button variant="secondary" onClick={onCancel} disabled={saving}>Cancel</Button>
            </div>
          )}
        </form>
      </Card>

      {showBatch && (
        <Card as="section" aria-labelledby="bd-h" className={styles.card}>
          <h2 id="bd-h" className={styles.cardTitle}>Batch and department</h2>
          <dl className={styles.dl}>
            <div><dt>Batch</dt><dd>{batchName || '—'}</dd></div>
            <div><dt>Department</dt><dd>{typeof department === 'string' ? department : '—'}</dd></div>
          </dl>
        </Card>
      )}

      <Card as="section" aria-labelledby="sec-h" className={styles.card}>
        <h2 id="sec-h" className={styles.cardTitle}>Security</h2>
        <form onSubmit={onPassword} noValidate className={styles.form}>
          {pwError && <ErrorState message={pwError} />}
          <div className={styles.grid}>
            <Field label="New password" type="password" autoComplete="new-password" value={password}
              rules={rules} onChange={(e) => setPassword(e.target.value)} />
            <Field label="Confirm new password" type="password" autoComplete="new-password" value={confirm}
              onChange={(e) => setConfirm(e.target.value)} />
          </div>
          <div className={styles.actions}>
            <Button type="submit" variant="secondary" loading={pwSaving} disabled={!password}>
              {pwSaving ? 'Updating…' : 'Change password'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Profile;
