import React, { useState } from 'react';
import axios from 'axios';

export default function WorkshopDetail({ workshop, onBack }) {
  const [form, setForm] = useState({
    userName: '',
    userPhone: '',
    userEmail: '',
    vehicleType: 'Car',
    vehicleNumber: '',
    issueDescription: '',
    serviceType: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.userName || !form.userPhone || !form.userEmail || !form.issueDescription) {
      setError('Please fill all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:8080/api/requests', {
        ...form,
        workshopId: workshop.id,
        workshopName: workshop.name,
      });
      setSubmitted(true);
    } catch (e) {
      setError('Booking failed. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={onBack}>
        ← Back
      </button>

      <div style={styles.infoCard}>
        <div style={styles.infoHeader}>
          <h2 style={styles.name}>{workshop.name}</h2>
          <span
            style={{
              ...styles.badge,
              background: workshop.isOpen ? '#e6f4ea' : '#fce8e6',
              color: workshop.isOpen ? '#2e7d32' : '#c62828',
            }}
          >
            {workshop.isOpen ? '🟢 Open' : '🔴 Closed'}
          </span>
        </div>

        <p style={styles.detail}>👤 {workshop.ownerName}</p>
        <p style={styles.detail}>
          📍 {workshop.address}, {workshop.city}, {workshop.state}
        </p>
        <p style={styles.detail}>📞 {workshop.phone}</p>
        <p style={styles.detail}>
          ⭐ {workshop.rating?.toFixed(1)} ({workshop.totalRatings} ratings)
        </p>

        {workshop.distanceKm != null && (
          <p style={styles.detail}>📏 {workshop.distanceKm} km away</p>
        )}

        <div style={styles.services}>
          {workshop.services?.split(',').map((s) => (
            <span key={s} style={styles.tag}>
              {s.trim()}
            </span>
          ))}
        </div>
      </div>

      {submitted ? (
        <div style={styles.successBox}>
          <p style={styles.successIcon}>🎉</p>
          <h3>Booking Submitted!</h3>
          <p>
            Your request has been sent to <strong>{workshop.name}</strong>.
          </p>
          <p>
            They will contact you on <strong>{form.userPhone}</strong> shortly.
          </p>
          <button style={styles.backBtn2} onClick={onBack}>
            Back to Workshops
          </button>
        </div>
      ) : (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>🔧 Book a Service</h3>

          {error && <p style={styles.error}>{error}</p>}

          <label style={styles.label}>Your Name *</label>
          <input
            style={styles.input}
            name="userName"
            value={form.userName}
            onChange={handleChange}
          />

          <label style={styles.label}>Phone Number *</label>
          <input
            style={styles.input}
            name="userPhone"
            value={form.userPhone}
            onChange={handleChange}
          />

          <label style={styles.label}>Email *</label>
          <input
            style={styles.input}
            name="userEmail"
            value={form.userEmail}
            onChange={handleChange}
          />

          <label style={styles.label}>Vehicle Type *</label>
          <select
            style={styles.input}
            name="vehicleType"
            value={form.vehicleType}
            onChange={handleChange}
          >
            <option>Car</option>
            <option>Bike</option>
            <option>Truck</option>
            <option>Auto</option>
          </select>

          <label style={styles.label}>Vehicle Number</label>
          <input
            style={styles.input}
            name="vehicleNumber"
            value={form.vehicleNumber}
            onChange={handleChange}
          />

          <label style={styles.label}>Service Type</label>
          <select
            style={styles.input}
            name="serviceType"
            value={form.serviceType}
            onChange={handleChange}
          >
            <option value="">Select service</option>
            {workshop.services?.split(',').map((s) => (
              <option key={s} value={s.trim()}>
                {s.trim()}
              </option>
            ))}
          </select>

          <label style={styles.label}>Describe your issue *</label>
          <textarea
            style={{ ...styles.input, height: 80 }}
            name="issueDescription"
            value={form.issueDescription}
            onChange={handleChange}
          />

          <button
            style={styles.submitBtn}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Submitting...' : '🚀 Submit Booking Request'}
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: 600, margin: '0 auto', padding: 16 },

  backBtn: {
    background: 'none',
    border: 'none',
    color: '#1976d2',
    fontWeight: 700,
    cursor: 'pointer',
    marginBottom: 16,
  },

  infoCard: {
    background: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },

  infoHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: { fontSize: 18, fontWeight: 800 },

  badge: {
    fontSize: 12,
    padding: '3px 10px',
    borderRadius: 20,
  },

  detail: { fontSize: 13, color: '#555' },

  services: { display: 'flex', flexWrap: 'wrap', gap: 6 },

  tag: {
    background: '#e3f2fd',
    padding: '2px 8px',
    borderRadius: 12,
    fontSize: 11,
  },

  formCard: {
    background: '#fff',
    borderRadius: 12,
    padding: 16,
  },

  formTitle: { fontSize: 16, fontWeight: 700 },

  label: { fontSize: 12, marginTop: 10 },

  input: {
    width: '100%',
    padding: '10px',
    borderRadius: 8,
    border: '1px solid #ddd',
    marginBottom: 10,
    boxSizing: 'border-box',
  },

  submitBtn: {
    background: '#1976d2',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: 10,
    cursor: 'pointer',
  },

  successBox: { textAlign: 'center', padding: 20 },

  successIcon: { fontSize: 30 },

  backBtn2: {
    marginTop: 10,
    padding: 10,
    border: 'none',
    background: '#1976d2',
    color: '#fff',
    borderRadius: 8,
    cursor: 'pointer',
  },

  error: { color: 'red' },
};