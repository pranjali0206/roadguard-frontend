import React from 'react';

export default function WorkshopCard({ workshop, onClick }) {
  return (
    <div style={styles.card} onClick={onClick}>
      <div style={styles.header}>
        <h3 style={styles.name}>{workshop.name}</h3>
        <span style={{
          ...styles.badge,
          background: workshop.isOpen ? '#e6f4ea' : '#fce8e6',
          color: workshop.isOpen ? '#2e7d32' : '#c62828'
        }}>
          {workshop.isOpen ? '🟢 Open' : '🔴 Closed'}
        </span>
      </div>

      <p style={styles.address}>📍 {workshop.address}, {workshop.city}</p>
      <p style={styles.phone}>📞 {workshop.phone}</p>

      <div style={styles.services}>
        {workshop.services?.split(',').map(s => (
          <span key={s} style={styles.tag}>{s.trim()}</span>
        ))}
      </div>

      <div style={styles.footer}>
        <span>⭐ {workshop.rating?.toFixed(1) ?? '0.0'}</span>
        {workshop.distanceKm != null && (
          <span style={styles.distance}>📏 {workshop.distanceKm} km away</span>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: { fontSize: 16, fontWeight: 700 },
  badge: {
    fontSize: 12,
    padding: '3px 10px',
    borderRadius: 20,
    fontWeight: 600,
  },
  address: { fontSize: 13, color: '#666', marginBottom: 4 },
  phone: { fontSize: 13, color: '#666', marginBottom: 8 },
  services: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  tag: {
    background: '#e3f2fd',
    color: '#1565c0',
    fontSize: 11,
    padding: '2px 8px',
    borderRadius: 12,
    fontWeight: 500,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 13,
    color: '#555',
  },
  distance: { color: '#1976d2', fontWeight: 600 },
};