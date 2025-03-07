import React, { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import useStore from '../../store';
import FlightsApi from '../../services/flights';
import dateLib from '../../libraries/date';

const AddFlightModal = ({ member, type, owned, onClose }) => {
  const { current, addMemberFlights } = useStore((store) => store.tripSlice);
  const [flightNumber, setFlightNumber] = useState('');
  const [flightDate, setFlightDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [flights, setFlights] = useState([]);
  const [modalViews, setModalViews] = useState({
    0: '',
    1: 'future',
    2: 'future',
  });
  const [viewing, setViewing] = useState(0);
  const [searchedFlight, setSearchedFlight] = useState(null);

  const errorTimeoutRef = useRef(null);

  const flashError = (errorMessage) => {
    setError(errorMessage);
    if (errorTimeoutRef.current) {
      clearTimeout(errorTimeoutRef.current);
    }
    errorTimeoutRef.current = setTimeout(() => {
      setError(null);
    }, 2000);
  };

  const searchFlight = async () => {
    if (!flightNumber.length) {
      flashError('You must enter a flight number');
      return;
    } else if (!dateLib.isValidFlightDateFormat(flightDate)) {
      flashError('Date must be valid and in YYYY-MM-DD format');
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const flightFetchResponse = await FlightsApi.fetchFlight(
        flightNumber,
        flightDate,
      );
      const fetchedFlightData = flightFetchResponse.data;
      if (!fetchedFlightData || fetchedFlightData.length === 0) {
        flashError('Flight not found');
      } else {
        setSearchedFlight({
          flightNumber: fetchedFlightData[0].flight.iata,
          airline: fetchedFlightData[0].airline.name,
          date: new Date(fetchedFlightData[0].flight_date),
          departAirport: fetchedFlightData[0].departure.airport,
          departAirportCode: fetchedFlightData[0].departure.iata,
          arrivalAirport: fetchedFlightData[0].arrival.airport,
          arrivalAirportCode: fetchedFlightData[0].arrival.iata,
          takeoffTime: fetchedFlightData[0].departure.scheduled,
          landingTime: fetchedFlightData[0].arrival.scheduled,
          latitude: fetchedFlightData[0].latitude,
          longitude: fetchedFlightData[0].longitude,
        });
      }
    } catch (err) {
      flashError('Error fetching flight details');
    }

    setLoading(false);
  };

  const handleAddFlightToPlan = () => {
    if (searchedFlight) {
      if (
        flights.some(
          (flight) =>
            flight.flightNumber === searchedFlight.flightNumber &&
            flight.date.getTime() === searchedFlight.date.getTime(),
        )
      ) {
        flashError('Flight is already in the plan');
        return false;
      }
      setFlights(flights.concat([searchedFlight]));
      return true;
    }
    return false;
  };

  const handleConfirmFlightPlan = async () => {
    if (flights.length === 0) {
      flashError('Please search for a valid flight before adding.');
      return;
    }
    try {
      await addMemberFlights(current._id, flights, type);
      onClose();
    } catch (err) {
      flashError('Failed to update flight. Please try again.');
      console.error(err);
    }
  };

  const handleViewChange = (direction) => {
    const end = Object.keys(modalViews).length - 1;
    if ((viewing < 1 && direction < 0) || (viewing === end && direction > 0)) {
      return;
    }
    if (direction === 1) {
      setModalViews({
        ...modalViews,
        [viewing]: 'past',
        [viewing + 1]: '',
      });
    } else {
      setModalViews({
        ...modalViews,
        [viewing]: 'future',
        [viewing - 1]: '',
      });
    }
    setViewing(viewing + direction);
  };

  const renderExisitingFlights = () => {
    return (
      <div className={`modal-content ${modalViews[0]}`}>
        <h2>
          {member.flights[type].length > 0
            ? `Change ${type.charAt(0).toUpperCase() + type.slice(1)} Flight(s)`
            : `Add ${type.charAt(0).toUpperCase() + type.slice(1)} Flight(s)`}
          &nbsp;for {member.profile.firstName}
        </h2>
        <hr />
        {member.flights[type].length > 0 ? (
          <div className="existing-flights">
            {member.flights[type].map((flight) => (
              <div className="flight-preview" key={flight._id}>
                <p className="airport">
                  {flight.departAirportCode}
                  <FontAwesomeIcon icon={faArrowRight} />
                  {flight.arrivalAirportCode}
                </p>
                <p className="timing">
                  {dateLib.formatDateTime(flight.takeoffTime)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-flights">No current flights</p>
        )}
        <div className="view-controls">
          <button type="button" className="modal-btn" onClick={onClose}>
            Back
          </button>
          {owned && (
            <button
              type="button"
              className="modal-btn"
              onClick={() => handleViewChange(1)}
            >
              Change Flight Plan
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderSearchFlights = () => {
    return (
      <div className={`modal-content ${modalViews[1]}`}>
        <h2>
          {member.flights[type]
            ? `Change ${type.charAt(0).toUpperCase() + type.slice(1)} Flight(s)`
            : `Add ${type.charAt(0).toUpperCase() + type.slice(1)} Flight(s)`}
          &nbsp;for {member.profile.firstName}
        </h2>
        <hr />
        <div className="modal-lookup">
          <h3>Flight lookup</h3>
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
          {searchedFlight && (
            <div className="flight-preview" key={searchedFlight._id}>
              <p className="airport">
                {searchedFlight.departAirportCode}
                <FontAwesomeIcon icon={faArrowRight} />
                {searchedFlight.arrivalAirportCode}
              </p>
              <p className="timing">
                {dateLib.formatDateTime(searchedFlight.takeoffTime)}
              </p>
            </div>
          )}
        </div>
        <div className="view-controls">
          <button
            type="button"
            onClick={() => {
              setFlightNumber('');
              setFlightDate('');
              setFlights([]);
              setSearchedFlight(null);
              handleViewChange(-1);
            }}
          >
            Back
          </button>
          <button
            type="button"
            className={!searchedFlight ? 'disabled' : ''}
            onClick={() => {
              if (searchedFlight) {
                if (handleAddFlightToPlan()) {
                  setSearchedFlight(null);
                  handleViewChange(1);
                }
              }
            }}
          >
            Add Flight
          </button>
        </div>
      </div>
    );
  };

  const renderNewFlightPlan = () => {
    return (
      <div className={`modal-content ${modalViews[2]}`}>
        <h2>
          {member.flights[type]
            ? `Change ${type.charAt(0).toUpperCase() + type.slice(1)} Flight(s)`
            : `Add ${type.charAt(0).toUpperCase() + type.slice(1)} Flight(s)`}
          &nbsp;for {member.profile.firstName}
        </h2>
        <hr />
        {flights.length > 0 ? (
          <div className="existing-flights">
            {flights.map((flight, index) => (
              <div className="flight-preview" key={flight.flightNumber}>
                <p className="airport">
                  {flight.departAirportCode}
                  <FontAwesomeIcon icon={faArrowRight} />
                  {flight.arrivalAirportCode}
                </p>
                <p className="timing">
                  {dateLib.formatDateTime(flight.takeoffTime)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p>No current flights</p>
        )}
        <div className="view-controls">
          <button
            type="button"
            className="modal-btn"
            onClick={() => handleViewChange(-1)}
          >
            Add Another Flight
          </button>
          <button
            type="button"
            className="modal-btn"
            onClick={() => {
              handleConfirmFlightPlan();
              onClose();
            }}
          >
            Confirm Flight Plan
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="modal-overlay">
      {renderExisitingFlights()}
      {renderSearchFlights()}
      {renderNewFlightPlan()}
    </div>
  );
};

export default AddFlightModal;
