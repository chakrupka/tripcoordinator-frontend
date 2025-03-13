import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';
import dateLib from '../libraries/date';

const Trips = () => {
  const { user } = useStore((store) => store.userSlice);
  const { setTrip } = useStore((store) => store.tripSlice);
  const { setFlightPaths, setSortedFlightEvents } = useStore(
    (store) => store.flightSlice,
  );
  const navigate = useNavigate();

  useEffect(() => {
    if (user === null) {
      navigate('/');
    } else if (user) {
      setTrip(null);
      setFlightPaths([]);
      setSortedFlightEvents([]);
    }
  }, [user]);

  const renderTripWidget = (tripDetails) => {
    const { _id, coverUrl, tripName, location, startDate, membersCount } =
      tripDetails;
    return (
      <button
        type="button"
        className="trip-widget"
        key={_id}
        onClick={() => navigate(`/trips/${_id}/overview`)}
      >
        <img alt="thumbnail" src={coverUrl} />
        <div className="info">
          <div className="overview">
            <h2 className="name">{tripName}</h2>
            <h3 className="location-date">
              {`${location.split(',')[0]}, ${dateLib.monthString(
                startDate,
              )} ${dateLib.yearString(startDate)}`}
            </h3>
          </div>
          <div className="status">
            <div className="availability">&nbsp;</div>
            <p className="members">
              {membersCount} member{membersCount > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </button>
    );
  };

  return user ? (
    <div className="trips-screen">
      <div className="header">
        <h1 className="title">My Trips</h1>
        <button
          type="button"
          onClick={() => navigate('/trips/newtrip')}
          className="new-trip-button"
        >
          Create a Trip
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </div>
      {user &&
        user.trips &&
        (user.trips.length > 0 ? (
          <div className="carousel">
            {user.trips.map((trip) => renderTripWidget(trip))}
          </div>
        ) : (
          <h2 className="no-trips-title">
            You don&apos;t have any trips.
            <br />
            Create or join one, and it&apos;ll show up here!
          </h2>
        ))}
    </div>
  ) : null;
};

export default Trips;
