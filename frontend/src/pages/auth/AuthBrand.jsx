import React from 'react';
import { Heart } from 'lucide-react';
import styles from './LoginForm.module.css';

/** Compact RLyfe brand header used at the top of auth cards. */
const AuthBrand = ({ className = styles.cardBrand }) => (
  <div className={className}>
    <span className={styles.brandMark}><Heart size={24} fill="currentColor" aria-hidden="true" /></span>
    <div>
      <div className={styles.brandText}>RLyfe</div>
      <div className={styles.college}>Rajagiri College of Social Sciences &middot; NSS</div>
    </div>
  </div>
);

export default AuthBrand;
