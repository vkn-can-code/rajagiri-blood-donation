import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Users } from 'lucide-react';
import { getAllUsers } from '../../services/adminService';
import { PageHeader, DataTable, EmptyState, ErrorState, Button, StatusBadge, roleLabel } from '../../components/ui';
import styles from './UserAnalyticsIndex.module.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const ROLES = ['student', 'faculty', 'non_teaching', 'volunteer', 'faculty_admin', 'admin', 'super_admin'];

const UserAnalyticsIndex = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roleFilter, setRoleFilter] = useState('all');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('all');
  const [donorFilter, setDonorFilter] = useState('all');

  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setUsers(await getAllUsers());
    } catch (err) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const rows = useMemo(() => users.filter(u => {
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesBlood = bloodGroupFilter === 'all' || u.blood_group === bloodGroupFilter;
    const matchesDonor = donorFilter === 'all' ||
      (donorFilter === 'donor' && u.has_donated) ||
      (donorFilter === 'non_donor' && !u.has_donated);
    return matchesRole && matchesBlood && matchesDonor;
  }).map(u => ({ ...u, roleText: roleLabel(u.role), donorText: u.has_donated ? 'Verified donor' : 'Non-donor' })),
  [users, roleFilter, bloodGroupFilter, donorFilter]);

  const hasActiveFilters = roleFilter !== 'all' || bloodGroupFilter !== 'all' || donorFilter !== 'all';
  const clearFilters = () => { setRoleFilter('all'); setBloodGroupFilter('all'); setDonorFilter('all'); };

  const columns = [
    { key: 'name', header: 'User', render: u => (
      <div className={styles.userCell}>
        <span className={styles.userName}>{u.name}</span>
        <span className={styles.userEmail}>{u.email || 'No email provided'}</span>
      </div>
    ) },
    { key: 'roleText', header: 'Role' },
    { key: 'blood_group', header: 'Blood group', render: u => u.blood_group || 'Unknown' },
    { key: 'donorText', header: 'Donor status', render: u => (
      <StatusBadge status={u.has_donated ? 'approved' : 'closed'} label={u.donorText} />
    ) },
  ];

  const filterSelect = (id, label, value, onChange, children) => (
    <div className={styles.filter}>
      <label htmlFor={id} className={styles.filterLabel}>{label}</label>
      <select id={id} value={value} onChange={e => onChange(e.target.value)}>{children}</select>
    </div>
  );

  return (
    <div className={styles.pageWrap}>
      <PageHeader title="User analytics" description="Select a user to view their complete activity timeline." />
      {error && <ErrorState message={error} onRetry={fetchUsers} />}

      <DataTable
        caption="Users"
        columns={columns}
        rows={rows}
        loading={isLoading}
        searchKeys={['name', 'email', 'roleText']}
        pageSize={10}
        toolbar={
          <div className={styles.filters}>
            {filterSelect('ua-role', 'Role', roleFilter, setRoleFilter, <>
              <option value="all">All roles</option>
              {ROLES.map(r => <option key={r} value={r}>{roleLabel(r)}</option>)}
            </>)}
            {filterSelect('ua-blood', 'Blood group', bloodGroupFilter, setBloodGroupFilter, <>
              <option value="all">All blood groups</option>
              {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </>)}
            {filterSelect('ua-donor', 'Donor status', donorFilter, setDonorFilter, <>
              <option value="all">All</option>
              <option value="donor">Verified donors</option>
              <option value="non_donor">Non-donors</option>
            </>)}
            {hasActiveFilters && <Button size="sm" variant="ghost" onClick={clearFilters}>Clear filters</Button>}
          </div>
        }
        actions={u => (
          <Button size="sm" variant="secondary" aria-label={`View analytics for ${u.name}`} onClick={() => navigate(`/admin/users/${u.id}/analytics`)}>
            View analytics<ChevronRight size={16} aria-hidden="true" />
          </Button>
        )}
        empty={<EmptyState icon={Users} title="No users match">Try a different search or clear the filters.</EmptyState>}
      />
    </div>
  );
};

export default UserAnalyticsIndex;
