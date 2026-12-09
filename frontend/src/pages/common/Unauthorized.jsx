// src/pages/common/Unauthorized.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { EmptyState, Button } from '../../components/ui';
import styles from './Unauthorized.module.css';

const Unauthorized = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  return (
    <main className={styles.page}>
      <EmptyState
        icon={ShieldAlert}
        title="Access denied"
        action={
          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => navigate(-1)}>Go back</Button>
            {isAuthenticated
              ? <Button as={Link} to="/dashboard">Go to dashboard</Button>
              : <Button as={Link} to="/login">Log in</Button>}
          </div>
        }
      >
        You do not have permission to view this page.
      </EmptyState>
    </main>
  );
};

export default Unauthorized;
