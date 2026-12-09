// This file is src/pages/auth/RegisterForm.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { Button, Field } from '../../components/ui';
import uiStyles from '../../components/ui/ui.module.css';
import AuthBrand from './AuthBrand';
import styles from './LoginForm.module.css';

export const MIN_PASSWORD = 6; // matches Backend validateRegister: isLength({ min: 6 })
const EMAIL_RE = /^\S+@\S+\.\S+$/;
const ORDER = ['name', 'email', 'phone', 'password', 'confirmPassword'];

const RegisterForm = ({
  handleSubmit,
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  error,
  isLoading,
  onRetry
}) => {
  const [touched, setTouched] = useState({});
  const digits = phone.replace(/\D/g, '');

  const errors = {
    name: !name.trim() ? 'Enter your full name.' : '',
    email: !email.trim() ? 'Enter your email address.' : !EMAIL_RE.test(email.trim()) ? 'Enter a valid email address, for example name@example.com.' : '',
    phone: !phone.trim() ? 'Enter your phone number.' : digits.length < 10 ? 'Phone number must be at least 10 digits.' : '',
    password: password.length < MIN_PASSWORD ? `Password must be at least ${MIN_PASSWORD} characters.` : '',
    confirmPassword: !confirmPassword ? 'Re-enter your password.' : confirmPassword !== password ? 'Passwords do not match.' : '',
  };
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const err = (k) => (touched[k] ? errors[k] : '');

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])));
    const firstBad = ORDER.find((k) => errors[k]);
    if (firstBad) {
      document.getElementById(`reg-${firstBad}`)?.focus();
      return;
    }
    handleSubmit(e);
  };

  const rules = [
    { label: `At least ${MIN_PASSWORD} characters`, ok: password.length >= MIN_PASSWORD },
  ];

  return (
    <div className={styles.centerPage}>
      <div className={styles.formCard}>
        <AuthBrand />
        <h1 className={styles.formTitle}>Create your donor account</h1>
        <p className={styles.formSubtitle}>Already registered? <Link to="/login">Log in</Link></p>

        {error && (
          <div className={`${uiStyles.alert} ${styles.banner}`} role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <div className={uiStyles.alertBody}>{error}</div>
            {onRetry && <Button size="sm" variant="secondary" onClick={onRetry}>Try again</Button>}
          </div>
        )}

        <form onSubmit={onSubmit} noValidate>
          <Field id="reg-name" label="Full name" type="text" autoComplete="name" value={name}
            onChange={(e) => setName(e.target.value)} onBlur={blur('name')} error={err('name')} required />
          <Field id="reg-email" label="Email" type="email" autoComplete="email" value={email}
            onChange={(e) => setEmail(e.target.value)} onBlur={blur('email')} error={err('email')} required />
          <Field id="reg-phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" value={phone}
            hint="At least 10 digits."
            onChange={(e) => setPhone(e.target.value)} onBlur={blur('phone')} error={err('phone')} required />
          <Field id="reg-password" label="Password" type="password" autoComplete="new-password" value={password}
            rules={rules}
            onChange={(e) => setPassword(e.target.value)} onBlur={blur('password')} error={err('password')} required />
          <Field id="reg-confirmPassword" label="Confirm password" type="password" autoComplete="new-password" value={confirmPassword}
            hint={confirmPassword && confirmPassword === password ? 'Passwords match.' : undefined}
            onChange={(e) => setConfirmPassword(e.target.value)} onBlur={blur('confirmPassword')} error={err('confirmPassword')} required />

          <Button type="submit" block loading={isLoading}>
            {isLoading ? 'Creating account…' : 'Create account'}
          </Button>
        </form>

        <p className={styles.formLink}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
