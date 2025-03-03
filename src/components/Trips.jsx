import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';
import * as dateLib from '../libraries/date';

const Trips = () => {
  const { user } = useStore((store) => store.userSlice);
  const navigate = useNavigate();

  useEffect(() => {
    if (user === null) {
      navigate('/');
    }
  }, [user]);

  const renderTripWidget = (tripDetails) => {
    const { _id, coverUrl, tripName, location, startDate, members } =
      tripDetails;
    const numMembers = members ? members.length : 0;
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
            <div className="name">{tripName}</div>
            <div className="location-date">
              {`${location.split(',')[0]}, ${dateLib.monthString(
                startDate,
              )} ${dateLib.yearString(startDate)}`}
            </div>
          </div>
          <div className="status">
            <div className="availability">
              &nbsp;{/* not yet implemented */}
            </div>
            <div className="members">
              {numMembers} member{numMembers > 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </button>
    );
  };

  return user ? (
    <div className="trips-screen">
      <div className="header">
        <div className="title">My Trips</div>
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
