import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import useStore from '../store';

const Trip = () => {
  const { user } = useStore((store) => store.userSlice);
  const { current, getTrip } = useStore((store) => store.tripSlice);
  const params = useParams();

  useEffect(() => {
    if (user) {
      getTrip(params.tripId);
    }
  }, [params.tripId, user]);

  return (current ? (
    <div className="trip-container">
      <div className="trip-heading">
        <img className="trip-image" src={current.coverUrl} alt="destination" />
        <div className="trip-details">
          <div className="trip-info">
            <h1>{current.tripName}</h1>
            <h2>{current.location}</h2>
          </div>
          <div className="trip-progress">
            Progress Bar coming here
          </div>
        </div>
      </div>
      <div className="trip-slider">
        {current.members.map((member) => (
          <div className="trip-member">
            <div className="trip-member-name">
              <span>Person ID: {member}</span>
            </div>
            <div className="trip-member-details">
              <p>Status: Booked</p>
              <p>Flight Departure Info</p>
              <p>Flight Arrival Info</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  ) : (<div>Loading</div>));
};

export default Trip;
