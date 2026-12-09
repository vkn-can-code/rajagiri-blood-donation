import {
  LayoutGrid, Users, BookUser, GraduationCap, FileText, Landmark, User, Shield,
  History as HistoryIcon, Mail, Settings, Activity, Droplet, UserCheck, CalendarDays,
  MapPin, BellRing, BadgeCheck, ClipboardList, Phone, Globe,
} from 'lucide-react';

const DONOR_ROLES = ['student', 'volunteer', 'non_teaching', 'faculty'];
export const isDonorRole = (role) => DONOR_ROLES.includes(role);

// Existing permission gating preserved from the previous Sidebar.
const can = (user, perm) => user.role === 'super_admin' || user.permissions?.[perm] === true;

const donorItems = [
  { to: '/dashboard', label: 'Home', icon: LayoutGrid },
  { to: '/requests', label: 'Urgent Requests', icon: Droplet },
  { to: '/camps', label: 'Blood Camps', icon: MapPin },
  { to: '/student/my-donations', label: 'My Donations', icon: FileText },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/contact', label: 'Contact', icon: Phone },
];

/** Returns [{ id, title, collapsible, items:[{to,label,icon,badge?}] }] for the user. */
export const buildNav = (user) => {
  if (!user) return [];
  const role = user.role;
  const isAdmin = role === 'admin' || role === 'super_admin';

  if (isAdmin) {
    const groups = [
      { id: 'overview', title: 'Overview', items: [{ to: '/dashboard', label: 'Dashboard', icon: LayoutGrid }] },
      { id: 'people', title: 'People', collapsible: true, items: [
        can(user, 'manage_users') && { to: '/admin/users', label: 'Users', icon: Users },
        can(user, 'manage_users') && { to: '/admin/user-analytics', label: 'User Analytics', icon: Activity },
        can(user, 'manage_departments') && { to: '/admin/departments', label: 'Departments', icon: Landmark },
        can(user, 'manage_batches') && { to: '/admin/batches', label: 'Batches', icon: BookUser },
      ] },
      { id: 'blood', title: 'Blood', collapsible: true, items: [
        can(user, 'manage_requests') && { to: '/admin/requests', label: 'Requests', icon: Droplet },
        can(user, 'manage_requests') && { to: '/admin/request-list', label: 'Responses', icon: UserCheck },
        can(user, 'manage_camps') && { to: '/admin/camps', label: 'Camps', icon: CalendarDays },
        can(user, 'manage_emails') && { to: '/admin/pending-reminders', label: 'Pending Reminders', icon: BellRing },
      ] },
      { id: 'comm', title: 'Communication', collapsible: true, items: [
        can(user, 'manage_emails') && { to: '/admin/emails', label: 'Emails', icon: Mail },
        can(user, 'manage_requests') && { to: '/admin/notification-rules', label: 'Notification Rules', icon: BellRing },
      ] },
      { id: 'system', title: 'System', collapsible: true, items: [
        can(user, 'view_history') && { to: '/history', label: 'History', icon: HistoryIcon },
        role === 'super_admin' && { to: '/admin/privileges', label: 'Privileges', icon: Shield },
        role === 'super_admin' && { to: '/admin/settings', label: 'Settings', icon: Settings },
      ] },
      { id: 'public', title: 'View public site', collapsible: true, defaultCollapsed: true, items: [
        { to: '/requests', label: 'Urgent Requests', icon: Globe },
        { to: '/camps', label: 'Blood Camps', icon: MapPin },
        { to: '/profile', label: 'My Profile', icon: User },
      ] },
    ];
    return groups.map(g => ({ ...g, items: g.items.filter(Boolean) })).filter(g => g.items.length);
  }

  const groups = [{ id: 'main', title: null, items: donorItems }];
  if (role === 'faculty_admin') {
    groups.push({ id: 'class', title: 'My Class', items: [
      { to: '/faculty_admin/my-class', label: 'Class Overview', icon: GraduationCap },
      { to: '/faculty_admin/pending-donations', label: 'Approve Donations', icon: BadgeCheck, badgeKey: 'pending' },
      { to: '/admin/request-list', label: 'Responses', icon: ClipboardList },
      { to: '/history', label: 'Batch History', icon: HistoryIcon },
    ] });
  }
  return groups;
};

/** Bottom tab bar items for donors (<1024px). */
const TAB_LABELS = { '/requests': 'Requests', '/camps': 'Camps', '/student/my-donations': 'Donations' };
export const donorTabs = donorItems
  .filter(i => i.to !== '/contact')
  .map(i => ({ ...i, label: TAB_LABELS[i.to] || i.label }));
