import React, { useState, useEffect } from 'react';
import { getRequestsByWorkshop, updateRequestStatus } from '../api/requestApi';

const STATUS_COLORS = {
  PENDING:   { bg: '#FFF8E1', color: '#F57F17', label: '⏳ Pending' },
  ACCEPTED:  { bg: '#E8F5E9', color: '#2E7D32', label: '✅ Accepted' },
  REJECTED:  { bg: '#FFEBEE', color: '#C62828', label: '❌ Rejected' },
  COMPLETED: { bg: '#E3F2FD', color: '#1565C0', label: '🏁 Completed' },
};

export default function OwnerDashboard({ workshopId, workshopName, onBack }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await getRequestsByWorkshop(workshopId);
      setRequests(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const handleStatus = async (id, status) => {
    try {
      await updateRequestStatus(id, status);
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    } catch (e) { console.error(e); }
  };

  const filtered = filter === 'ALL' ? requests : requests.filter(r => r.status === filter);

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={onBack}>← Back</button>

      <div style={styles.header}>
        <h2 style={styles.title}>🏪 Owner Dashboard</h2>
        <p style={styles.sub}>{workshopName}</p>
      </div>

      {/* Stats Row */}
      <div style={styles.statsRow}>
        {['ALL', 'PENDING', 'ACCEPTED', 'COMPLETED', 'REJECTED'].map(s => (
          <button
            key={s}
            style={{
              ...styles.statBtn,
              background: filter === s ? '#1976d2' : '#fff',
              color: filter === s ? '#fff' : '#333',
            }}
            onClick={() => setFilter(s)}
          >
            {s === 'ALL' ? '📋 All' : STATUS_COLORS[s].label}
            <span style={styles.count}>
              {s === 'ALL' ? requests.length : requests.filter(r => r.status === s).length}
            </span>
          </button>
        ))}
      </div>

      {loading ? <p style={styles.info}>Loading requests...</p> :
        filtered.length === 0 ? <p style={styles.info}>No requests found.</p> :
        filtered.map(r => (
          <div key={r.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div>
                <p style={styles.userName}>👤 {r.userName}</p>
                <p style={styles.meta}>📞 {r.userPhone} &nbsp;|&nbsp; ✉️ {r.userEmail}</p>
              </div>
              <span style={{
                ...styles.badge,
                background: STATUS_COLORS[r.status].bg,
                color: STATUS_COLORS[r.status].color,
              }}>
                {STATUS_COLORS[r.status].label}
              </span>
            </div>

            <div style={styles.details}>
              <p>🚗 {r.vehicleType} &nbsp;|&nbsp; 🔧 {r.serviceType} &nbsp;|&nbsp; 🪪 {r.vehicleNumber}</p>
              <p style={styles.issue}>"{r.issueDescription}"</p>
              <p style={styles.time}>📅 {new Date(r.createdAt).toLocaleString()}</p>
            </div>

            {r.status === 'PENDING' && (
              <div style={styles.actions}>
                <button style={styles.acceptBtn} onClick={() => handleStatus(r.id, 'ACCEPTED')}>
                  ✅ Accept
                </button>
                <button style={styles.rejectBtn} onClick={() => handleStatus(r.id, 'REJECTED')}>
                  ❌ Reject
                </button>
              </div>
            )}
            {r.status === 'ACCEPTED' && (
              <div style={styles.actions}>
                <button style={styles.completeBtn} onClick={() => handleStatus(r.id, 'COMPLETED')}>
                  🏁 Mark as Completed
                </button>
              </div>
            )}
          </div>
        ))
      }
    </div>
  );
}

const styles = {
  page: { maxWidth: 640, margin: '0 auto', padding: 16 },
  backBtn: { background: 'none', border: 'none', color: '#1976d2', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginBottom: 16, padding: 0 },
  header: { background: 'linear-gradient(135deg, #1976d2, #42a5f5)', borderRadius: 16, padding: '20px 24px', marginBottom: 16, color: '#fff' },
  title: { fontSize: 22, fontWeight: 800, margin: 0 },
  sub: { fontSize: 14, opacity: 0.85, marginTop: 4 },
  statsRow: { display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  statBtn: { border: '2px solid #1976d2', borderRadius: 20, padding: '6px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 },
  count: { background: 'rgba(255,255,255,0.3)', borderRadius: 10, padding: '1px 7px', fontSize: 11 },
  info: { textAlign: 'center', color: '#888', marginTop: 40, fontSize: 15 },
  card: { background: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  userName: { fontWeight: 700, fontSize: 15, margin: 0 },
  meta: { fontSize: 12, color: '#666', marginTop: 4 },
  badge: { fontSize: 12, padding: '4px 12px', borderRadius: 20, fontWeight: 700, whiteSpace: 'nowrap' },
  details: { borderTop: '1px solid #f0f0f0', paddingTop: 10, fontSize: 13, color: '#555', lineHeight: 1.8 },
  issue: { fontStyle: 'italic', color: '#333', margin: '4px 0' },
  time: { fontSize: 11, color: '#aaa' },
  actions: { display: 'flex', gap: 10, marginTop: 12 },
  acceptBtn: { flex: 1, padding: '10px', background: '#2e7d32', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13 },
  rejectBtn: { flex: 1, padding: '10px', background: '#c62828', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13 },
  completeBtn: { flex: 1, padding: '10px', background: '#1565c0', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13 },
};