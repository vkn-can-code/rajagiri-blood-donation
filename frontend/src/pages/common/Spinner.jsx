import React from 'react';
import styles from './Spinner.module.css';

/** Spinner: use inside buttons / small regions. For page loads prefer Skeleton. */
const Spinner = ({ size = 'large' }) => {
  const sizeClass = size === 'small' ? styles.small : styles.large;
  return (
    <div className={`${styles.spinnerContainer} ${sizeClass}`} role="status" aria-live="polite">
      <div className={styles.spinner} />
      <span className="sr-only">Loading…</span>
    </div>
  );
};

export default Spinner;
