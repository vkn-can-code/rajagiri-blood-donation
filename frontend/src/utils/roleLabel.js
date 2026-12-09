// Presentation labels only. Role names used in logic/API stay unchanged.
const LABELS = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  faculty_admin: 'Faculty Admin',
  faculty: 'Faculty',
  non_teaching: 'Staff',
  volunteer: 'Volunteer',
  student: 'Donor',
};

export const roleLabel = (role) =>
  LABELS[role] || (role ? role.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : '');

export const initials = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'U';

const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export const formatDate = (d) => {
  if (!d) return '—';
  const x = new Date(d);
  return isNaN(x) ? '—' : dateFmt.format(x);
};

export const relativeDate = (d) => {
  const x = new Date(d);
  if (isNaN(x)) return '';
  const days = Math.floor((Date.now() - x.getTime()) / 86400000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  return formatDate(x);
};
