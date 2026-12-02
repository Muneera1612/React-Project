import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const hotelIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const userIcon = L.divIcon({
  className: 'user-dot',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function FitToUser({ hotelLat, hotelLng, userLat, userLng }) {
  const map = useMap();

  useEffect(() => {
    if (userLat != null && userLng != null) {
      map.fitBounds(
        [
          [hotelLat, hotelLng],
          [userLat, userLng],
        ],
        { padding: [50, 50], maxZoom: 15 }
      );
    }
  }, [map, hotelLat, hotelLng, userLat, userLng]);

  return null;
}

function MapView({ latitude, longitude, title }) {
  const hotelPosition = [Number(latitude), Number(longitude)];
  const [user, setUser] = useState(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  const handleShowMyLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    setLocating(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUser({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocating(false);
      },
      (error) => {
        setLocating(false);
        setLocationError(
          error.code === error.PERMISSION_DENIED
            ? 'Location permission denied. Allow location access in your browser to see your position.'
            : 'Could not get your location. Please try again.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <section className="map-section" aria-labelledby="map-heading">
      <h2 id="map-heading">Location</h2>

      <div className="map-toolbar">
        <button
          type="button"
          className="btn btn-outline"
          onClick={handleShowMyLocation}
          disabled={locating}
        >
          {locating ? 'Locating...' : 'Show my location'}
        </button>
        {locationError && <span className="error-text">{locationError}</span>}
      </div>

      <MapContainer
        center={hotelPosition}
        zoom={14}
        scrollWheelZoom={false}
        className="map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={hotelPosition} icon={hotelIcon}>
          <Popup>{title}</Popup>
        </Marker>

        {user && (
          <Marker position={[user.lat, user.lng]} icon={userIcon}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        <FitToUser
          hotelLat={hotelPosition[0]}
          hotelLng={hotelPosition[1]}
          userLat={user ? user.lat : null}
          userLng={user ? user.lng : null}
        />
      </MapContainer>
    </section>
  );
}

export default MapView;