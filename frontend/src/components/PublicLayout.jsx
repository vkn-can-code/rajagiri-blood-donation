import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import DashboardLayout from './DashboardLayout';
import { useAuth } from '../hooks/useAuth';

// Logged-in users keep the sidebar shell on /requests, /camps and /contact.
const PublicLayout = () => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <DashboardLayout />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      <Navbar />
      <main id="main-content" style={{ flex: 1, position: 'relative' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default PublicLayout;
