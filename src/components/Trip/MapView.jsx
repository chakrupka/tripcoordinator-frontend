import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useParams } from 'react-router';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import AnimatedFlightPath from './AnimatedFlightPath';
import useStore from '../../store';

const customIcon = new L.Icon({
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  iconSize: [25, 40],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const fetchCoordinates = async (location) => {
  try {
    let searchQuery = location;

    if (!searchQuery.toLowerCase().includes('airport')) {
      searchQuery += ' Airport';
    }

    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`,
    );

    const data = await response.json();

    if (data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
  } catch (error) {
    console.error(`Error fetching coordinates for ${location}:`, error);
  }

  return null;
};

const MapView = () => {
  const { current, getTrip } = useStore((store) => store.tripSlice);
  const { user } = useStore((store) => store.userSlice);
  const { tripId } = useParams();
  const [flightPaths, setFlightPaths] = useState([]);

  useEffect(() => {
    if (user) {
      getTrip(tripId);
    }
  }, [tripId, user]);

  useEffect(() => {
    if (!current || !current.members) return;

    const fetchFlightPaths = async () => {
      const mappedFlights = await Promise.all(
        current.members.map(async (member) => {
          if (!member.flight) {
            console.warn(`⚠️ Warning: No flight data for member ${member.profile._id}`);
            return null;
          }

          const fromCoords = await fetchCoordinates(member.flight.departAirport);
          const toCoords = await fetchCoordinates(member.flight.arrivalAirport);

          if (!fromCoords || !toCoords) {
            console.warn(`⚠️ Warning: Missing coordinates for ${member.flight.departAirport} or ${member.flight.arrivalAirport}`);
            return {
              id: member.profile._id,
              from: { name: member.flight.departAirport, coords: null },
              to: { name: member.flight.arrivalAirport, coords: null },
              warning: true,
            };
          }

          return {
            id: member.profile._id,
            from: { name: member.flight.departAirport, coords: fromCoords },
            to: { name: member.flight.arrivalAirport, coords: toCoords },
            warning: false,
          };
        }),
      );

      setFlightPaths(mappedFlights.filter((flight) => flight !== null));
    };

    fetchFlightPaths();
  }, [current]);

  return (
    <div className="map-container">
      {flightPaths.some((flight) => flight.warning) && (
        <div className="warning-message">
          ⚠️ Some flight locations could not be found. Check the flight details.
        </div>
      )}

      <MapContainer id="mapContainer" center={[39.8283, -98.5795]} zoom={4}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {flightPaths.map((flight) => (
          <React.Fragment key={flight.id}>
            {flight.warning ? null : (
              <>
                <Marker position={flight.from.coords} icon={customIcon}>
                  <Popup>{flight.from.name}</Popup>
                </Marker>
                <Marker position={flight.to.coords} icon={customIcon}>
                  <Popup>{flight.to.name}</Popup>
                </Marker>
                <AnimatedFlightPath from={flight.from.coords} to={flight.to.coords} />
              </>
            )}
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;
