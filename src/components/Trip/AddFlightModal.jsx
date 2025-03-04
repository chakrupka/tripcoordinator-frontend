import React, { useState } from 'react';
import useStore from '../../store';
import FlightsApi from '../../services/flights';
import dateLib from '../../libraries/date';

const AddFlightModal = ({ member, onClose }) => {
  const { current, addMemberFlight } = useStore((store) => store.tripSlice);
  const [flightNumber, setFlightNumber] = useState('');
  const [flightDate, setFlightDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [flightData, setFlightData] = useState(null);

  const searchFlight = async () => {
    setLoading(true);
    setError(null);

    try {
      const flightFetchResponse = await FlightsApi.fetchFlight(
        flightNumber,
        flightDate,
      );
      console.log(flightFetchResponse);
      const fetchedFlightData = flightFetchResponse.data;
      console.log(fetchedFlightData);

      if (!fetchedFlightData || fetchedFlightData.length === 0) {
        setError('Flight not found');
        setFlightData(null);
      } else {
        setFlightData(fetchedFlightData[0]);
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
      await addMemberFlight(current._id, {
        flightNumber: flightData.flight.iata,
        airline: flightData.airline.name,
        date: new Date(flightData.flight_date),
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
        <h2>
          {member.flight ? 'Change Flight' : 'Add Flight'} for{' '}
          {member.profile.firstName}
        </h2>

        {member.flight ? (
          <div className="existing-flight">
            <p>
              <strong>Current Flight:</strong> {member.flight.flightNumber}
            </p>
            <p>
              <strong>Departure:</strong> {member.flight.departAirport}
              <br />
              {dateLib.formatDateTime(member.flight.takeoffTime)}
            </p>
            <p>
              <strong>Arrival:</strong> {member.flight.arrivalAirport}
              <br />
              {dateLib.formatDateTime(member.flight.landingTime)}
            </p>
            <p>
              <strong>Status:</strong> {member.flight.flightStatus || 'Booked'}
            </p>
            <p style={{ color: 'red' }}>
              Changing flight will replace the current one.
            </p>
          </div>
        ) : (
          <p>No flight information provided.</p>
        )}

        <input
          type="text"
          className="modal-input"
          placeholder="Flight Number (e.g., AA100)"
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
        />
        <input
          type="text"
          className="modal-input"
          placeholder="Flight Date (YYYY-MM-DD)"
          value={flightDate}
          onChange={(e) => setFlightDate(e.target.value)}
        />
        <button
          type="button"
          className="modal-btn"
          onClick={searchFlight}
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search Flight'}
        </button>

        {error && <p className="modal-error">{error}</p>}
        {flightData && (
          <div className="flight-details">
            <p>
              <strong>Flight:</strong> {flightData.flight.iata}
            </p>
            <p>
              <strong>Departure:</strong> {flightData.departure.airport}
              <br />
              <span>{dateLib.formatDateTime(flightData.departure.estimated)}</span>
            </p>
            <p>
              <strong>Arrival:</strong> {flightData.arrival.airport}
              <br />
              <span>{dateLib.formatDateTime(flightData.arrival.estimated)}</span>
            </p>
            <p>
              <strong>Status:</strong> {flightData.flight_status}
            </p>
            <button
              type="button"
              className="modal-btn confirm"
              onClick={handleAddOrUpdateFlight}
            >
              {member.flight ? 'Update Flight' : 'Confirm Flight'}
            </button>
          </div>
        )}

        <button type="button" className="modal-close-btn" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddFlightModal;
