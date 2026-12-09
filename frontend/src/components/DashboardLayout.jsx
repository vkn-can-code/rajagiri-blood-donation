import React, { useCallback, useEffect, useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import { useAuth } from '../hooks/useAuth';
import { donorTabs, isDonorRole } from './navConfig';
import api from '../services/api';
import { getPendingDonations } from '../services/facultyService';
import styles from './DashboardLayout.module.css';

const useIsDesktop = () => {
  const q = '(min-width: 1024px)';
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const h = (e) => setM(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);
  return m;
};

const DashboardLayout = () => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const isDesktop = useIsDesktop();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [pending, setPending] = useState(0);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { if (isDesktop) setOpen(false); }, [isDesktop]);

  // Unread bell count + faculty pending approvals (existing endpoints, read-only).
  useEffect(() => {
    if (!user) return;
    let alive = true;
    api.get('/notifications').then(r => {
      if (alive && Array.isArray(r.data)) setUnread(r.data.filter(n => !n.is_read).length);
    }).catch(() => {});
    if (user.role === 'faculty_admin') {
      getPendingDonations().then(d => { if (alive && Array.isArray(d)) setPending(d.length); }).catch(() => {});
    }
    return () => { alive = false; };
  }, [user, pathname]);

  const showTabs = !isDesktop && user && isDonorRole(user.role);

  return (
    <div className={styles.layoutGrid}>
      <a href="#main-content" className={styles.skipLink}>Skip to content</a>
      <DashboardHeader showMenuButton={!isDesktop} isSidebarOpen={open} unread={unread}
        onToggleSidebar={() => setOpen(o => !o)} />
      <Sidebar isOpen={open} onClose={close} pendingCount={pending} isDesktop={isDesktop} />
      <main id="main-content" tabIndex={-1} className={`${styles.content} ${showTabs ? styles.withTabs : ''}`}>
        <Outlet />
      </main>
      {open && !isDesktop && <div className={styles.mobileOverlay} onClick={close} aria-hidden="true" />}
      {showTabs && (
        <nav className={styles.tabBar} aria-label="Quick navigation">
          {donorTabs.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) => `${styles.tab} ${(isActive || (to === '/dashboard' && /\/dashboard$/.test(pathname))) ? styles.tabActive : ''}`}>
              <Icon size={22} aria-hidden="true" /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
};

export default DashboardLayout;
