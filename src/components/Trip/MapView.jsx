import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useParams } from 'react-router';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-ant-path';
import AnimatedFlightPath from './AnimatedFlightPath';
import useStore from '../../store';

const customIcon = new L.Icon({
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  iconSize: [25, 40],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const hotelIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/88/88973.png',
  iconSize: [30, 40],
  iconAnchor: [15, 40],
  popupAnchor: [0, -35],
});

const getColorForUser = (userId) => {
  const hash = Array.from(userId).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const hue = (hash * 137) % 360;
  return `hsl(${hue}, 80%, 50%)`;
};

const fetchCoordinates = async (location) => {
  try {
    const searchQuery = location.includes('Airport') ? location : `${location} Airport`;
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
  const [sortedFlightEvents, setSortedFlightEvents] = useState([]);
  const [highlightedUser, setHighlightedUser] = useState(null);

  useEffect(() => {
    if (user) {
      getTrip(tripId);
    }
  }, [tripId, user]);

  useEffect(() => {
    if (!current || !current.members) return;

    const fetchFlightPaths = async () => {
      const mappedFlights = await Promise.all(
        current.members.flatMap((member) => {
          if (!member.flights) {
            console.warn(`⚠️ Warning: No flight data for member ${member.profile._id}`);
            return [];
          }

          const color = getColorForUser(member.profile._id);
          const flights = [...member.flights.departure, ...member.flights.arrival]
            .sort((a, b) => new Date(a.takeoffTime || a.landingTime) - new Date(b.takeoffTime || b.landingTime));

          return flights.map(async (flight, index) => {
            const fromCoords = await fetchCoordinates(flight.departAirport);
            const toCoords = await fetchCoordinates(flight.arrivalAirport);

            return {
              id: `${member.profile._id}-${index}`,
              userId: member.profile._id,
              name: `${member.profile.firstName} ${member.profile.lastName.charAt(0)}.`,
              color,
              flightNumber: flight.flightNumber,
              legNumber: index + 1,
              from: {
                name: flight.departAirport,
                coords: fromCoords,
                time: flight.takeoffTime ? new Date(flight.takeoffTime) : null,
              },
              to: {
                name: flight.arrivalAirport,
                coords: toCoords,
                time: flight.landingTime ? new Date(flight.landingTime) : null,
              },
            };
          });
        }),
      );

      const validFlights = (await Promise.all(mappedFlights.flat())).filter((flight) => flight !== null);

      // *** START: Added lines to remove duplicate flights
      const uniqueFlights = [];
      const seen = new Set();

      for (const flight of validFlights) {
        const fromTime = flight.from.time ? flight.from.time.getTime() : null;
        const toTime = flight.to.time ? flight.to.time.getTime() : null;
        const signature = [
          flight.userId,
          flight.from.name,
          fromTime,
          flight.to.name,
          toTime,
        ].join('|');

        if (!seen.has(signature)) {
          seen.add(signature);
          uniqueFlights.push(flight);
        }
      }
      // *** END: Added lines to remove duplicate flights

      setFlightPaths(uniqueFlights);

      const flightEvents = uniqueFlights.flatMap((flight) => [
        {
          id: `${flight.id}-dep`,
          type: 'Departure',
          person: flight.name,
          userId: flight.userId,
          airport: flight.from.name,
          time: flight.from.time,
          color: flight.color,
        },
        {
          id: `${flight.id}-arr`,
          type: 'Arrival',
          person: flight.name,
          userId: flight.userId,
          airport: flight.to.name,
          time: flight.to.time,
          color: flight.color,
        },
      ]);

      const sortedEvents = flightEvents.filter((event) => event.time).sort((a, b) => a.time - b.time);
      setSortedFlightEvents(sortedEvents);
      console.log('Generated Flight Paths:', uniqueFlights);
    };

    fetchFlightPaths();
  }, [current]);

  const toggleHighlight = (userId) => {
    setHighlightedUser((prev) => (prev === userId ? null : userId));
  };

  return (
    <div className="map-view-container">
      <div className="map-wrapper">
        {flightPaths.some((flight) => !flight.from.coords || !flight.to.coords) && (
          <div className="warning-message">
            ⚠️ Some flight locations could not be found. These flights are not displayed on the map.
          </div>
        )}
        <MapContainer id="mapContainer" center={[39.8283, -98.5795]} zoom={4}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {current?.hotelLatitude && current?.hotelLongitude && (
            <Marker position={[current.hotelLatitude, current.hotelLongitude]} icon={hotelIcon}>
              <Popup>
                <strong>🏨 {current.hotelName}</strong>
                <br />
                📍 Location: {current.hotelLatitude}, {current.hotelLongitude}
              </Popup>
            </Marker>
          )}

          {flightPaths.map((flight) => {
            const isHighlighted = highlightedUser === flight.userId;

            return (
              <React.Fragment key={flight.id}>
                {flight.from.coords && (
                  <Marker position={flight.from.coords} icon={customIcon}>
                    <Popup>{flight.from.name}</Popup>
                  </Marker>
                )}
                {flight.to.coords && (
                  <Marker position={flight.to.coords} icon={customIcon}>
                    <Popup>{flight.to.name}</Popup>
                  </Marker>
                )}
                {flight.from.coords && flight.to.coords && (
                  <AnimatedFlightPath
                    from={flight.from.coords}
                    to={flight.to.coords}
                    color={flight.color}
                    highlighted={isHighlighted}
                  />
                )}
              </React.Fragment>
            );
          })}
        </MapContainer>
      </div>

      <div className="flight-sidebar">
        <h3>Schedule</h3>
        {current?.hotelName && (
          <div className="hotel-entry">
            <h4>🏨 Hotel Booked</h4>
            <p><strong>{current.hotelName}</strong></p>
            <p>📍 Location: {current.hotelLatitude}, {current.hotelLongitude}</p>
          </div>
        )}
        <div className="flight-list">
          {Object.entries(
            sortedFlightEvents.reduce((acc, event) => {
              const dateKey = event.time.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              });

              if (!acc[dateKey]) acc[dateKey] = [];
              acc[dateKey].push(event);
              return acc;
            }, {}),
          ).map(([date, events]) => (
            <div key={date} className="flight-day">
              <h4 className="flight-date">{date}</h4>
              {events.map((event) => {
                const isHighlighted = highlightedUser === event.userId;
                return (
                  <div
                    key={event.id}
                    className={`flight-item ${isHighlighted ? 'highlighted' : ''}`}
                    onClick={() => toggleHighlight(event.userId)}
                    onKeyDown={(e) => e.key === 'Enter' && toggleHighlight(event.userId)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="color-indicator" style={{ backgroundColor: event.color }} />
                    <div className="flight-content">
                      <div className="flight-person">
                        <strong>{event.person}</strong>
                      </div>
                      <div className="flight-info">
                        {event.type === 'Departure' ? 'Departs' : 'Arrives'} at {event.airport}
                      </div>
                      <div className="flight-time">{event.time.toLocaleTimeString()}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapView;
