import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ChevronDown, Droplet, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { buildNav } from './navConfig';
import { roleLabel, initials } from '../utils/roleLabel';
import styles from './DashboardLayout.module.css';

const STORE = 'rlyfe.nav.collapsed';
const readCollapsed = () => {
  try { return JSON.parse(localStorage.getItem(STORE)) || null; } catch { return null; }
};

const isDash = (to, pathname) => to === '/dashboard' && /\/dashboard$/.test(pathname);

const Sidebar = ({ isOpen, onClose, pendingCount = 0, isDesktop }) => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const groups = buildNav(user);
  const [collapsed, setCollapsed] = useState(() => readCollapsed() || {});
  const ref = useRef(null);

  useEffect(() => { localStorage.setItem(STORE, JSON.stringify(collapsed)); }, [collapsed]);

  // Drawer: Esc closes, focus is trapped while open on small screens.
  useEffect(() => {
    if (!isOpen || isDesktop) return undefined;
    const el = ref.current;
    const focusables = () => el.querySelectorAll('a[href], button:not([disabled])');
    focusables()[0]?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0]; const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, isDesktop, onClose]);

  if (!user) return null;

  const hidden = !isDesktop && !isOpen;
  return (
    <aside
      ref={ref}
      id="app-sidebar"
      className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}
      aria-label="Sidebar"
      inert={hidden}
    >
      <div className={styles.sidebarHeader}>
        <Link to="/dashboard" className={styles.brand} onClick={onClose}>
          <span className={styles.brandMark} aria-hidden="true"><Droplet size={20} /></span>
          <span className={styles.brandName}>RLyfe</span>
        </Link>
        {!isDesktop && (
          <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Close menu">
            <X size={22} aria-hidden="true" />
          </button>
        )}
      </div>

      <nav className={styles.sidebarNav} aria-label="Main">
        {groups.map(g => {
          const isCollapsed = g.collapsible && (collapsed[g.id] ?? !!g.defaultCollapsed);
          const containsActive = g.items.some(i => pathname === i.to || pathname.startsWith(i.to + '/'));
          const open = !isCollapsed || containsActive;
          return (
            <div key={g.id} className={styles.navGroup}>
              {g.title && (g.collapsible ? (
                <button type="button" className={styles.groupToggle} aria-expanded={open}
                  aria-controls={`nav-${g.id}`}
                  onClick={() => setCollapsed(c => ({ ...c, [g.id]: open }))}>
                  <span>{g.title}</span>
                  <ChevronDown size={16} aria-hidden="true" className={open ? styles.chevOpen : ''} />
                </button>
              ) : <div className={styles.sidebarSectionTitle}>{g.title}</div>)}
              {open && (
                <div id={`nav-${g.id}`} className={styles.groupItems}>
                  {g.items.map(({ to, label, icon: Icon, badgeKey }) => (
                    <NavLink key={g.id + to} to={to} onClick={onClose}
                      className={({ isActive }) => `${styles.sidebarLink} ${(isActive || isDash(to, pathname)) ? styles.sidebarLinkActive : ''}`}
                      aria-current={isDash(to, pathname) ? 'page' : undefined}>
                      <Icon size={20} aria-hidden="true" />
                      <span>{label}</span>
                      {badgeKey === 'pending' && pendingCount > 0 && (
                        <span className={styles.countBadge} aria-label={`${pendingCount} pending`}>{pendingCount}</span>
                      )}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className={styles.sidebarFooter}>
        <span className={styles.avatar} aria-hidden="true">{initials(user.name)}</span>
        <div className={styles.footerText}>
          <div className={styles.footerName}>{user.name}</div>
          <div className={styles.footerRole}>{roleLabel(user.role)}</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
