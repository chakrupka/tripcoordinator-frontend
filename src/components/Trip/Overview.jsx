import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import useStore from '../../store';
import ProgressBar from './ProgressBar';
import AddFlightModal from './AddFlightModal';

const Overview = () => {
  const { user, anonymous } = useStore((store) => store.userSlice);
  const { current, getTrip, getTripAnonymously, setTrip } = useStore(
    (store) => store.tripSlice,
  );
  const params = useParams();
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    if (user) {
      getTrip(params.tripId);
    } else if (anonymous) {
      getTripAnonymously(params.tripId);
    }
    return () => setTrip(null);
  }, [params.tripId, user, anonymous]);

  const openModal = (member) => {
    setSelectedMember(member);
  };

  const closeModal = () => {
    setSelectedMember(null);
  };

  const renderStatus = (member) => {
    if (member.flight) {
      return <span className="status-booked">Booked</span>;
    }
    // Once availability is implemented, we can do something like:
    // } else if (!member.flight && member.availability) {
    //   return <span className="status-eligible">Not booked</span>
    // }
    return <span className="status-inactive">Inactive</span>;
  };

  const formatDateTime = (isoString) => {
    return new Date(isoString).toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZoneName: 'short',
    });
  };

  const renderFlightInfo = (member, type) => {
    if (!member.flight) {
      return (
        <div className="no-flight-info">Has not submitted flight info</div>
      );
    }

    const airport =
      type === 'Arrival'
        ? member.flight.arrivalAirport
        : member.flight.departAirport;
    const time =
      type === 'Arrival'
        ? member.flight.landingTime
        : member.flight.takeoffTime;

    return (
      <div className="flight-info">
        <div className="airport">{airport}</div>
        <div className="timing">{formatDateTime(time)}</div>
      </div>
    );
  };

  const renderMemberName = (member) => {
    if (user) {
      const isUser = member.profile._id === user._id;
      if (isUser) {
        return (
          <div className="trip-member-name" id="user">
            You
          </div>
        );
      }
    }
    return (
      <div className="trip-member-name">
        {member.profile.firstName} {member.profile.lastName.slice(0, 1)}.
      </div>
    );
  };

  if (!current || !current.members) {
    return null;
  }

  return (
    <div className="trip-container">
      <div className="trip-heading-wrapper">
        <div className="trip-heading">
          <img
            className="trip-image"
            src={current.coverUrl}
            alt="destination"
          />
          <div className="trip-details">
            <div className="trip-info">
              <h1>{current.tripName}</h1>
              <h2>{current.location}</h2>
            </div>
            <div className="trip-progress">
              <ProgressBar numSteps={5} step={3} />
            </div>
          </div>
        </div>
      </div>

      <div className="trip-slider">
        {current.members.map((member) => (
          <button
            type="button"
            className="trip-member"
            key={member.profile._id}
            onClick={() => openModal(member)}
          >
            {renderMemberName(member)}
            <div className="trip-member-details">
              <div className="member-status">
                Status: {renderStatus(member)}
              </div>
              <div className="arrival-departure">
                Arrival: {renderFlightInfo(member, 'Arrival')}
              </div>
              <div className="arrival-departure">
                Departure: {renderFlightInfo(member, 'Departure')}
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedMember && (
        <AddFlightModal member={selectedMember} onClose={closeModal} />
      )}
    </div>
  );
};

export default Overview;
