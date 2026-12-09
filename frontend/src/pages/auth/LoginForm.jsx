// This file is src/pages/auth/LoginForm.jsx

import React, { useState } from 'react';
import { Button, Field } from '../../components/ui';
import { AlertCircle } from 'lucide-react';
import styles from './LoginForm.module.css';
import uiStyles from '../../components/ui/ui.module.css';
import ForgotPasswordModal from '../../components/ForgotPasswordModal';
import AuthBrand from './AuthBrand';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

const LoginForm = ({
  handleSubmit,
  email,
  setEmail,
  password,
  setPassword,
  error,
  isLoading
}) => {
  const [showForgot, setShowForgot] = useState(false);
  const [touched, setTouched] = useState({});

  const errors = {
    email: !email.trim() ? 'Enter your email address.' : !EMAIL_RE.test(email.trim()) ? 'Enter a valid email address, for example name@example.com.' : '',
    password: !password ? 'Enter your password.' : '',
  };
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    const firstBad = ['email', 'password'].find((k) => errors[k]);
    if (firstBad) {
      document.getElementById(`login-${firstBad}`)?.focus();
      return;
    }
    handleSubmit(e);
  };

  return (
    <>
      {showForgot && <ForgotPasswordModal onClose={() => setShowForgot(false)} />}
      <div className={styles.formCard}>
        <AuthBrand />

        <h1 className={styles.formTitle}>Log in to RLyfe</h1>
        <p className={styles.formSubtitle}>Welcome back. Enter your details to continue.</p>

        {error && (
          <div className={`${uiStyles.alert} ${styles.banner}`} role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <div className={uiStyles.alertBody}>{error}</div>
          </div>
        )}

        <form onSubmit={onSubmit} noValidate>
          <Field
            id="login-email"
            label="Email"
            type="email"
            name="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={blur('email')}
            error={touched.email ? errors.email : ''}
            required
          />

          <Field
            id="login-password"
            label="Password"
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={blur('password')}
            error={touched.password ? errors.password : ''}
            required
          />

          <div className={styles.forgotRow}>
            <button type="button" className={styles.linkBtn} onClick={() => setShowForgot(true)}>
              Forgot password?
            </button>
          </div>

          <Button type="submit" block loading={isLoading}>
            {isLoading ? 'Logging in…' : 'Log in'}
          </Button>
        </form>
      </div>
    </>
  );
};

export default LoginForm;
