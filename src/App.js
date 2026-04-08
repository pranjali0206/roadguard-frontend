import React, { useState } from 'react';
import WorkshopPage from './pages/WorkshopPage';
import OwnerDashboard from './components/OwnerDashboard';
import UserDashboard from './components/UserDashboard';

export default function App() {
  const [page, setPage] = useState('home'); // 'home' | 'owner' | 'user'

  // For demo — using workshop 1 (Sharma Auto Works)
  const DEMO_WORKSHOP_ID = 1;
  const DEMO_WORKSHOP_NAME = 'Sharma Auto Works';

  if (page === 'owner') {
    return <OwnerDashboard
      workshopId={DEMO_WORKSHOP_ID}
      workshopName={DEMO_WORKSHOP_NAME}
      onBack={() => setPage('home')}
    />;
  }

  if (page === 'user') {
    return <UserDashboard onBack={() => setPage('home')} />;
  }

  return (
    <div>
      {/* Nav Bar */}
      <div style={styles.nav}>
        <span style={styles.navBrand}>🛡️ RoadGuard</span>
        <div style={styles.navLinks}>
          <button style={styles.navBtn} onClick={() => setPage('user')}>
            📋 My Bookings
          </button>
          <button style={styles.navBtn} onClick={() => setPage('owner')}>
            🏪 Owner Panel
          </button>
        </div>
      </div>
      <WorkshopPage />
    </div>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#fff',
    padding: '12px 24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  navBrand: { fontWeight: 800, fontSize: 18, color: '#1976d2' },
  navLinks: { display: 'flex', gap: 10 },
  navBtn: {
    padding: '8px 16px',
    borderRadius: 20,
    border: '2px solid #1976d2',
    background: '#fff',
    color: '#1976d2',
    fontWeight: 700,
    fontSize: 13,
    cursor: 'pointer',
  },
};