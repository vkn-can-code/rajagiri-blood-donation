// src/pages/common/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { EmptyState, Button } from '../../components/ui';
import styles from './Unauthorized.module.css';

const NotFound = () => {
  const { isAuthenticated } = useAuth();
  return (
    <main className={styles.page}>
      <EmptyState
        icon={SearchX}
        title="Page not found"
        action={
          <div className={styles.actions}>
            {isAuthenticated
              ? <Button as={Link} to="/dashboard">Go to dashboard</Button>
              : <Button as={Link} to="/login">Log in</Button>}
          </div>
        }
      >
        Sorry, the page you are looking for does not exist.
      </EmptyState>
    </main>
  );
};

export default NotFound;
