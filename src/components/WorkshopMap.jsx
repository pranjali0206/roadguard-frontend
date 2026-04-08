import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icon bug in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

export default function WorkshopMap({ workshops, userLocation }) {
  const center = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [22.7196, 75.8577]; // default: Indore

  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{ height: '100%', width: '100%', borderRadius: 12 }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* User location circle */}
      {userLocation && (
        <Circle
          center={[userLocation.lat, userLocation.lng]}
          radius={10000}
          pathOptions={{ color: '#1976d2', fillOpacity: 0.08 }}
        />
      )}

      {/* Workshop markers */}
      {workshops.map(w => (
        <Marker key={w.id} position={[w.latitude, w.longitude]}>
          <Popup>
            <strong>{w.name}</strong><br />
            {w.address}, {w.city}<br />
            📞 {w.phone}<br />
            {w.isOpen ? '🟢 Open' : '🔴 Closed'}<br />
            {w.distanceKm != null && `📏 ${w.distanceKm} km away`}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}