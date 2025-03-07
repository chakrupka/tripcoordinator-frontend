import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';
import dateLib from '../libraries/date';

const Trips = () => {
  const { user } = useStore((store) => store.userSlice);
  const navigate = useNavigate();

  useEffect(() => {
    if (user === null) {
      navigate('/');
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
            <div className="availability">
              &nbsp;{/* not yet implemented */}
            </div>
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
      <div className="carousel">
        {/* We should add a screen encouraging trip creation if they have none */}
        {user &&
          user.trips &&
          user.trips.length > 0 &&
          user.trips.map((trip) => renderTripWidget(trip))}
      </div>
      {/* table: todo */}
    </div>
  ) : null;
};

export default Trips;
