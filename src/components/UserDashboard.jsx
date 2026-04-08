import React, { useState, useEffect } from 'react';
import { getRequestsByUser } from '../api/requestApi';

const STATUS_COLORS = {
  PENDING:   { bg: '#FFF8E1', color: '#F57F17', label: '⏳ Pending', desc: 'Waiting for workshop to respond' },
  ACCEPTED:  { bg: '#E8F5E9', color: '#2E7D32', label: '✅ Accepted', desc: 'Workshop accepted your request' },
  REJECTED:  { bg: '#FFEBEE', color: '#C62828', label: '❌ Rejected', desc: 'Workshop could not take this request' },
  COMPLETED: { bg: '#E3F2FD', color: '#1565C0', label: '🏁 Completed', desc: 'Service completed successfully' },
};

export default function UserDashboard({ onBack }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchMyBookings = async () => {
    if (!email) { setError('Please enter your email.'); return; }
    setLoading(true);
    setError('');
    try {
      const res = await getRequestsByUser(email);
      setRequests(res.data);
      setSubmitted(true);
    } catch (e) {
      setError('Could not fetch bookings. Check your email.');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={onBack}>← Back</button>

      <div style={styles.header}>
        <h2 style={styles.title}>📋 My Bookings</h2>
        <p style={styles.sub}>Track all your service requests</p>
      </div>

      {!submitted ? (
        <div style={styles.emailCard}>
          <p style={styles.label}>Enter your email to see your bookings</p>
          <input
            style={styles.input}
            placeholder="yourname@gmail.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchMyBookings()}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button style={styles.submitBtn} onClick={fetchMyBookings} disabled={loading}>
            {loading ? 'Searching...' : '🔍 Find My Bookings'}
          </button>
        </div>
      ) : (
        <>
          <div style={styles.resultHeader}>
            <p style={styles.resultText}>
              Found <strong>{requests.length}</strong> booking{requests.length !== 1 ? 's' : ''} for <strong>{email}</strong>
            </p>
            <button style={styles.changeBtn} onClick={() => { setSubmitted(false); setRequests([]); }}>
              Change Email
            </button>
          </div>

          {requests.length === 0 ? (
            <p style={styles.info}>No bookings found for this email.</p>
          ) : (
            requests.map(r => (
              <div key={r.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <div>
                    <p style={styles.workshopName}>🏪 {r.workshopName}</p>
                    <p style={styles.meta}>🔧 {r.serviceType} &nbsp;|&nbsp; 🚗 {r.vehicleType} {r.vehicleNumber}</p>
                  </div>
                  <span style={{
                    ...styles.badge,
                    background: STATUS_COLORS[r.status].bg,
                    color: STATUS_COLORS[r.status].color,
                  }}>
                    {STATUS_COLORS[r.status].label}
                  </span>
                </div>

                <p style={styles.issue}>"{r.issueDescription}"</p>
                <p style={styles.statusDesc}>{STATUS_COLORS[r.status].desc}</p>
                <p style={styles.time}>📅 {new Date(r.createdAt).toLocaleString()}</p>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: 640, margin: '0 auto', padding: 16 },
  backBtn: { background: 'none', border: 'none', color: '#1976d2', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginBottom: 16, padding: 0 },
  header: { background: 'linear-gradient(135deg, #388e3c, #66bb6a)', borderRadius: 16, padding: '20px 24px', marginBottom: 16, color: '#fff' },
  title: { fontSize: 22, fontWeight: 800, margin: 0 },
  sub: { fontSize: 14, opacity: 0.85, marginTop: 4 },
  emailCard: { background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  label: { fontSize: 14, fontWeight: 600, color: '#555', marginBottom: 10 },
  input: { width: '100%', padding: '12px', borderRadius: 8, border: '1.5px solid #ddd', fontSize: 14, marginBottom: 12, boxSizing: 'border-box' },
  error: { color: '#e53935', fontSize: 13, marginBottom: 10 },
  submitBtn: { width: '100%', padding: 12, background: 'linear-gradient(135deg, #388e3c, #66bb6a)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer' },
  resultHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  resultText: { fontSize: 13, color: '#555' },
  changeBtn: { fontSize: 12, color: '#1976d2', background: 'none', border: 'none', fontWeight: 700, cursor: 'pointer' },
  info: { textAlign: 'center', color: '#888', marginTop: 40, fontSize: 15 },
  card: { background: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  workshopName: { fontWeight: 700, fontSize: 15, margin: 0 },
  meta: { fontSize: 12, color: '#666', marginTop: 4 },
  badge: { fontSize: 12, padding: '4px 12px', borderRadius: 20, fontWeight: 700, whiteSpace: 'nowrap' },
  issue: { fontStyle: 'italic', color: '#333', fontSize: 13, margin: '6px 0' },
  statusDesc: { fontSize: 12, color: '#888', marginBottom: 4 },
  time: { fontSize: 11, color: '#aaa' },
};