import React, { useState, useEffect } from 'react';
import WorkshopCard from '../components/WorkshopCard';
import WorkshopMap from '../components/WorkshopMap';
import WorkshopDetail from '../components/WorkshopDetail';
import { getNearbyWorkshops } from '../api/workshopApi';

export default function WorkshopPage() {
  const [workshops, setWorkshops] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [view, setView] = useState('list');
  const [radius, setRadius] = useState(10);
  const [loading, setLoading] = useState(false);
  const [selectedWorkshop, setSelectedWorkshop] = useState(null); // ← new

  useEffect(() => {
    const indore = { lat: 22.7196, lng: 75.8577 };
    setUserLocation(indore);
    fetchNearby(indore.lat, indore.lng, radius);
  }, []);

  const fetchNearby = async (lat, lng, r) => {
    setLoading(true);
    try {
      const res = await getNearbyWorkshops(lat, lng, r);
      setWorkshops(res.data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const handleRadiusChange = (e) => {
    const r = Number(e.target.value);
    setRadius(r);
    if (userLocation) fetchNearby(userLocation.lat, userLocation.lng, r);
  };

  // ── If a workshop is selected → show detail page ──
  if (selectedWorkshop) {
    return (
      <WorkshopDetail
        workshop={selectedWorkshop}
        onBack={() => setSelectedWorkshop(null)}
      />
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>🛡️ RoadGuard</h1>
        <p style={styles.subtitle}>Find nearby workshops instantly</p>
      </div>

      <div style={styles.controls}>
        <div style={styles.toggle}>
          <button
            style={{ ...styles.toggleBtn, ...(view === 'list' ? styles.activeBtn : {}) }}
            onClick={() => setView('list')}
          >
            📋 List
          </button>
          <button
            style={{ ...styles.toggleBtn, ...(view === 'map' ? styles.activeBtn : {}) }}
            onClick={() => setView('map')}
          >
            🗺️ Map
          </button>
        </div>

        {userLocation && (
          <div style={styles.radiusControl}>
            <label style={styles.label}>Radius: {radius} km</label>
            <input
              type="range"
              min="1"
              max="50"
              value={radius}
              onChange={handleRadiusChange}
              style={styles.slider}
            />
          </div>
        )}
      </div>

      <p style={styles.count}>
        {loading ? 'Finding workshops...' : `${workshops.length} workshops found`}
      </p>

      {view === 'list' ? (
        <div style={styles.list}>
          {workshops.map(w => (
            <WorkshopCard
              key={w.id}
              workshop={w}
              onClick={() => setSelectedWorkshop(w)} // ← new
            />
          ))}
        </div>
      ) : (
        <div style={styles.mapWrapper}>
          <WorkshopMap workshops={workshops} userLocation={userLocation} />
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: 600, margin: '0 auto', padding: '16px' },
  header: {
    background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
    borderRadius: 16,
    padding: '20px 24px',
    marginBottom: 16,
    color: '#fff',
  },
  title: { fontSize: 24, fontWeight: 800 },
  subtitle: { fontSize: 14, opacity: 0.85, marginTop: 4 },
  controls: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 10,
  },
  toggle: { display: 'flex', gap: 8 },
  toggleBtn: {
    padding: '8px 20px',
    borderRadius: 20,
    border: '2px solid #1976d2',
    background: '#fff',
    color: '#1976d2',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 13,
  },
  activeBtn: { background: '#1976d2', color: '#fff' },
  radiusControl: { display: 'flex', alignItems: 'center', gap: 10 },
  label: { fontSize: 13, fontWeight: 600, color: '#555' },
  slider: { width: 120 },
  count: { fontSize: 13, color: '#888', marginBottom: 12 },
  list: { paddingBottom: 24 },
  mapWrapper: { height: '70vh', borderRadius: 12, overflow: 'hidden' },
};