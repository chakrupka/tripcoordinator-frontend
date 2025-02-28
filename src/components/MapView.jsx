import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import AnimatedFlightPath from './AnimatedFlightPath';

const customIcon = new L.Icon({
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  iconSize: [25, 40],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const MapView = () => {
  const flights = [
    {
      id: 1,
      from: { name: 'New York City', coords: [40.7128, -74.0060] },
      to: { name: 'Los Angeles', coords: [34.0522, -118.2437] },
    },
    {
      id: 2,
      from: { name: 'Chicago', coords: [41.8781, -87.6298] },
      to: { name: 'Miami', coords: [25.7617, -80.1918] },
    },
  ];

  return (
    <MapContainer id="mapContainer" center={[39.8283, -98.5795]} zoom={4}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {flights.map((flight) => (
        <React.Fragment key={flight.id}>
          <Marker position={flight.from.coords} icon={customIcon}>
            <Popup>{flight.from.name}</Popup>
          </Marker>
          <Marker position={flight.to.coords} icon={customIcon}>
            <Popup>{flight.to.name}</Popup>
          </Marker>
          <AnimatedFlightPath from={flight.from.coords} to={flight.to.coords} />
        </React.Fragment>
      ))}
    </MapContainer>
  );
};

export default MapView;
