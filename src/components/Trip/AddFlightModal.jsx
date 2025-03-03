import React, { useState } from 'react';
import axios from 'axios';
import useStore from '../../store';
import AuthApi from '../../services/auth';
import TripsApi from '../../services/trips';

const { API_KEY } = import.meta.env;

const AddFlightModal = ({ member, onClose }) => {
  const { current } = useStore((store) => store.tripSlice);
  const [flightNumber, setFlightNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [flightData, setFlightData] = useState(null);

  const searchFlight = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get('http://api.aviationstack.com/v1/flights', {
        params: {
          access_key: API_KEY,
          flight_iata: flightNumber,
        },
      });

      if (!response.data.data || response.data.data.length === 0) {
        setError('Flight not found');
        setFlightData(null);
      } else {
        setFlightData(response.data.data[0]);
      }
    } catch (err) {
      setError('Error fetching flight details');
    }

    setLoading(false);
  };

  const handleAddOrUpdateFlight = async () => {
    if (!flightData) {
      setError('Please search for a valid flight before adding.');
      return;
    }

    try {
      const user = AuthApi.getUser();
      if (!user) {
        setError('User not authenticated');
        return;
      }

      const idToken = await user.getIdToken();
      const tripId = current._id;
      console.log('Trip ID:', tripId);
      console.log('Current trip object:', current);

      await TripsApi.addFlight(idToken, tripId, {
        flightNumber: flightData.flight.iata,
        airline: flightData.airline.name,
        departAirport: flightData.departure.airport,
        arrivalAirport: flightData.arrival.airport,
        takeoffTime: flightData.departure.estimated,
        landingTime: flightData.arrival.estimated,
        latitude: flightData.latitude,
        longitude: flightData.longitude,
      });

      onClose();
    } catch (err) {
      setError('Failed to update flight. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{member.flight ? 'Change Flight' : 'Add Flight'} for {member.profile.firstName}</h2>

        {member.flight ? (
          <div className="existing-flight">
            <p><strong>Current Flight:</strong> {member.flight.flightNumber}</p>
            <p><strong>Departure:</strong> {member.flight.departAirport}</p>
            <p><strong>Arrival:</strong> {member.flight.arrivalAirport}</p>
            <p><strong>Status:</strong> {member.flight.flightStatus || 'Booked'}</p>
            <p style={{ color: 'red' }}>Changing flight will replace the current one.</p>
          </div>
        ) : (
          <p>No flight information provided.</p>
        )}

        <input
          type="text"
          className="modal-input"
          placeholder="Enter Flight Number (e.g., AA100)"
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
        />
        <button type="button" className="modal-btn" onClick={searchFlight} disabled={loading}>
          {loading ? 'Searching...' : 'Search Flight'}
        </button>

        {error && <p className="modal-error">{error}</p>}
        {flightData && (
          <div className="flight-details">
            <p><strong>Flight:</strong> {flightData.flight.iata}</p>
            <p><strong>Departure:</strong> {flightData.departure.airport}</p>
            <p><strong>Arrival:</strong> {flightData.arrival.airport}</p>
            <p><strong>Status:</strong> {flightData.flight_status}</p>
            <button type="button" className="modal-btn confirm" onClick={handleAddOrUpdateFlight}>
              {member.flight ? 'Update Flight' : 'Confirm Flight'}
            </button>
          </div>
        )}

        <button type="button" className="modal-close-btn" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default AddFlightModal;
