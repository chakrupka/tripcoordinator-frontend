import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';
import useStore from '../../store';
import ProgressBar from './ProgressBar';
import AddFlightModal from './AddFlightModal';
import dateLib from '../../libraries/date';
import InviteModal from './InviteModal';
import AddHotelModal from './AddHotelModal';

const Overview = () => {
  const { user, anonymous } = useStore((store) => store.userSlice);
  const { current, getTrip, getTripAnonymously, setTrip } = useStore(
    (store) => store.tripSlice,
  );
  const params = useParams();
  const [flightModalParams, setFlightModalParams] = useState(null);
  const [hotelModalMember, setHotelModalMember] = useState(null);
  const [inviteModal, setInviteModal] = useState(false);

  useEffect(() => {
    if (user) {
      getTrip(params.tripId);
    } else if (anonymous) {
      getTripAnonymously(params.tripId);
    }
    return () => setTrip(null);
  }, [params.tripId, user, anonymous]);

  const openFlightModal = (member, type) => {
    setFlightModalParams({ member, type });
  };

  const closeFlightModal = () => {
    setFlightModalParams(null);
  };
  const openHotelModal = (member) => {
    setHotelModalMember(member);
  };

  const closeHotelModal = () => {
    setHotelModalMember(null);
  };

  const renderStatus = (member) => {
    if (
      member.flights.arrival.length > 0 ||
      member.flights.departure.length > 0
    ) {
      return <span className="status-booked">Booked</span>;
    }
    // Once availability is implemented, we can do something like:
    // } else if (!member.flight && member.availability) {
    //   return <span className="status-eligible">Not booked</span>
    // }
    return <span className="status-inactive">Inactive</span>;
  };

  const renderFlightInfo = (member, type) => {
    if (!member.flights[type].length) {
      return <p className="no-flight-info">Has not submitted flight info</p>;
    }

    const airport =
      type === 'arrival'
        ? member.flights.arrival.at(-1).arrivalAirport
        : member.flights.departure[0].departAirport;
    const time =
      type === 'arrival'
        ? member.flights.arrival.at(-1).landingTime
        : member.flights.departure[0].takeoffTime;

    return (
      <div className="flight-info">
        <p className="airport">{airport}</p>
        <p className="timing">{dateLib.formatDateTime(time)}</p>
      </div>
    );
  };

  const renderHotelInfo = () => {
    if (!current.hotelName || !current.hotelName.length) {
      return <p className="no-hotel-info">Has not submitted hotel info</p>;
    }

    return (
      <div className="hotel-info">
        <p className="hotel">{current.hotelName}</p>
      </div>
    );
  };

  const renderMemberName = (member) => {
    if (user && member.profile._id === user._id) {
      return (
        <h2 className="trip-member-name" id="user">
          You
        </h2>
      );
    }
    return (
      <h2 className="trip-member-name">
        {member.profile.firstName} {member.profile.lastName.slice(0, 1)}.
      </h2>
    );
  };

  const renderEditableFlight = (member, type) => {
    if (user && member.profile._id === user._id) {
      return (
        <button
          type="button"
          className="arrival-departure enabled"
          onClick={() => openFlightModal(member, type)}
        >
          {`${type.charAt(0).toUpperCase() + type.slice(1)}`}:{' '}
          {renderFlightInfo(member, type)}
        </button>
      );
    }
    return (
      <div type="button" className="arrival-departure">
        {`${type.charAt(0).toUpperCase() + type.slice(1)}`}:{' '}
        {renderFlightInfo(member, type)}
      </div>
    );
  };

  const renderEditableHotel = (member) => {
    if (user && member.profile._id === user._id) {
      return (
        <button
          type="button"
          className="hotel enabled"
          onClick={() => openHotelModal(member)}
        >
          <p>Hotel:</p>
          {renderHotelInfo()}
        </button>
      );
    }
    return (
      <div type="button" className="hotel">
        <p>Hotel:</p>
        {renderHotelInfo()}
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
          <div className="trip-member" key={member.profile._id}>
            {renderMemberName(member)}
            <div className="trip-member-details">
              <p className="member-status">Status: {renderStatus(member)}</p>
              {renderEditableFlight(member, 'arrival')}
              {renderEditableFlight(member, 'departure')}
              {renderEditableHotel(member)}
            </div>
          </div>
        ))}
        {user && !anonymous && (
          <button
            type="button"
            className="trip-member-invite"
            onClick={() => setInviteModal(true)}
          >
            <div className="trip-member-details">
              <FontAwesomeIcon icon={faUserPlus} />
              <p>Add members</p>
            </div>
          </button>
        )}
      </div>
      {flightModalParams && (
        <AddFlightModal
          member={flightModalParams.member}
          type={flightModalParams.type}
          onClose={closeFlightModal}
        />
      )}
      {hotelModalMember && (
        <AddHotelModal member={hotelModalMember} onClose={closeHotelModal} />
      )}
      {inviteModal && <InviteModal onClose={() => setInviteModal(false)} />}
    </div>
  );
};

export default Overview;
