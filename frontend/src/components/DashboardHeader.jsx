import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, Bell, User, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { initials } from '../utils/roleLabel';
import styles from './DashboardLayout.module.css';

const TITLES = [
  [/\/dashboard$/, 'Dashboard'], [/^\/profile/, 'My Profile'], [/^\/notifications/, 'Notifications'],
  [/^\/history/, 'History'], [/^\/requests\/.+\/respond/, 'Respond to request'], [/^\/requests/, 'Urgent Requests'],
  [/^\/camps/, 'Blood Camps'], [/^\/contact/, 'Contact'], [/my-donations/, 'My Donations'],
  [/my-class/, 'Class Overview'], [/pending-donations/, 'Approve Donations'],
  [/admin\/users\/.+\/analytics/, 'User Analytics'], [/admin\/users/, 'Users'], [/user-analytics/, 'User Analytics'],
  [/admin\/batches/, 'Batches'], [/admin\/departments/, 'Departments'], [/admin\/requests/, 'Requests'],
  [/request-list/, 'Responses'], [/admin\/camps\/.+/, 'Camp details'], [/admin\/camps/, 'Camps'],
  [/privileges/, 'Privileges'], [/admin\/emails/, 'Emails'], [/admin\/settings/, 'Settings'],
  [/pending-reminders/, 'Pending Reminders'],
];
const titleFor = (p) => (TITLES.find(([re]) => re.test(p)) || [null, ''])[1];

const DashboardHeader = ({ onToggleSidebar, isSidebarOpen, unread = 0, showMenuButton }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };
  const badge = unread > 9 ? '9+' : unread;
  const first = (user?.name || 'User').split(' ')[0];

  return (
    <header className={styles.header}>
      {showMenuButton && (
        <button type="button" className={styles.iconBtn} onClick={onToggleSidebar}
          aria-label="Open menu" aria-expanded={isSidebarOpen} aria-controls="app-sidebar">
          <Menu size={24} aria-hidden="true" />
        </button>
      )}
      <div className={styles.headerTitle}>{titleFor(pathname)}</div>

      <Link to="/notifications" className={styles.iconBtn}
        aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}>
        <Bell size={22} aria-hidden="true" />
        {unread > 0 && <span className={styles.bellBadge} aria-hidden="true">{badge}</span>}
      </Link>

      <div className={styles.profileMenu} ref={wrapRef}>
        <button ref={btnRef} type="button" className={styles.userBtn} onClick={() => setOpen(o => !o)}
          aria-haspopup="menu" aria-expanded={open} aria-label={`Account menu for ${user?.name || 'user'}`}>
          <span className={styles.avatar} aria-hidden="true">{initials(user?.name)}</span>
          <span className={styles.userName}>{first}</span>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        {open && (
          <div className={styles.profileDropdown} role="menu">
            <Link to="/profile" role="menuitem" className={styles.dropdownLink}><User size={16} aria-hidden="true" /> My Profile</Link>
            <Link to="/notifications" role="menuitem" className={styles.dropdownLink}><Bell size={16} aria-hidden="true" /> Notifications</Link>
            <button type="button" role="menuitem" className={`${styles.dropdownLink} ${styles.dropdownDanger}`} onClick={handleLogout}>
              <LogOut size={16} aria-hidden="true" /> Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default DashboardHeader;
