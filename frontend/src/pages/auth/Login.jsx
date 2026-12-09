// This file is src/pages/auth/Login.jsx

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Users, Droplets } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { login as loginService } from '../../services/authService';

import LoginForm from './LoginForm';
import AuthBrand from './AuthBrand';
import FirstLoginModal from '../../components/FirstLoginModal';
import styles from './LoginForm.module.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pendingUser, setPendingUser] = useState(null); // holds { user, token } when first login

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const { token, user } = await loginService({ email, password });

      if (user.is_first_login) {
        // Store token immediately so the change-password API call is authenticated
        login(user, token);
        setPendingUser({ user, token });
      } else {
        login(user, token);
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.message === 'Network Error' ? "Can't reach the server. Check your connection and try again." : (err.message || 'Login failed. Please check your credentials.'));
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChanged = () => {
    // Password has been reset — navigate to dashboard
    navigate(from, { replace: true });
  };

  return (
    <div className={styles.loginPage}>

      {/* First-login password reset modal */}
      {pendingUser && (
        <FirstLoginModal onSuccess={handlePasswordChanged} />
      )}

      {/* Left Pane - brand story (desktop only) */}
      <div className={styles.leftSection}>
        <AuthBrand className={styles.brandLogo} />

        <h1 className={styles.heroTitle}>
          One act of kindness can <span>save many lives.</span>
        </h1>

        <p className={styles.heroSubtitle}>
          RLyfe connects donors and those in need, making blood donation simple, fast and meaningful.
        </p>

        <div className={styles.featureList}>
          <div className={styles.featureItem}>
            <ShieldCheck size={24} className={styles.featureIcon} aria-hidden="true" />
            Secure and reliable
          </div>
          <div className={styles.featureItem}>
            <Users size={24} className={styles.featureIcon} aria-hidden="true" />
            Connect quickly
          </div>
          <div className={styles.featureItem}>
            <Droplets size={24} className={styles.featureIcon} aria-hidden="true" />
            Save lives together
          </div>
        </div>
      </div>

      {/* Right Pane - Form */}
      <div className={styles.rightSection}>
        <LoginForm
          handleSubmit={handleSubmit}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          error={error}
          isLoading={isLoading}
        />
      </div>

    </div>
  );
};

export default Login;