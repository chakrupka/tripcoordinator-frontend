import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import useStore from '../../store';
import ProgressBar from './ProgressBar';
import AddFlightModal from './AddFlightModal';
import dateLib from '../../libraries/date';
import InviteModal from './InviteModal';
import AddHotelModal from './AddHotelModal';

const Overview = () => {
  const { user, anonymous } = useStore((store) => store.userSlice);
  const { current, getTrip, getTripAnonymously } = useStore(
    (store) => store.tripSlice,
  );
  const params = useParams();
  const [flightModalParams, setFlightModalParams] = useState(null);
  const [hotelModalMember, setHotelModalMember] = useState(null);
  const [inviteModal, setInviteModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrip = async () => {
      const trip = await getTrip(params.tripId);
      if (!trip) {
        navigate('/');
      }
    };
    if (user && !current) {
      fetchTrip();
    } else if (anonymous && !current) {
      getTripAnonymously(params.tripId);
    }
  }, [params.tripId, current, user, anonymous]);

  const openFlightModal = (member, type, owned) => {
    setFlightModalParams({ member, type, owned });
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
    const airline =
      type === 'arrival'
        ? member.flights.arrival.at(-1).airline
        : member.flights.departure[0].airline;
    const airport =
      type === 'arrival'
        ? member.flights.arrival.at(-1).arrivalAirport
        : member.flights.departure[0].departAirport;
    const time =
      type === 'arrival'
        ? member.flights.arrival.at(-1).landingTime
        : member.flights.departure[0].takeoffTime;

    const timeStr = dateLib.formatDateTime(time);
    const index = timeStr.indexOf(', ');
    const noDayOfWeek = timeStr.slice(index + 2);

    return (
      <div className="flight-info">
        <p className="airport">{airport}</p>
        <p className="timing">{noDayOfWeek}</p>
        <p className="airline">{airline}</p>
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
    return (
      <button
        type="button"
        className="arrival-departure"
        onClick={() =>
          openFlightModal(member, type, user && member.profile._id === user._id)
        }
      >
        <span>
          {`${type.charAt(0).toUpperCase() + type.slice(1)}`}:
          {user && member.profile._id === user._id ? (
            <FontAwesomeIcon icon={faEdit} />
          ) : (
            <div />
          )}
        </span>
        {renderFlightInfo(member, type)}
      </button>
    );
  };

  return (
    current && (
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
              <ProgressBar current={current} />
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
                <button
                  type="button"
                  className="hotel enabled"
                  onClick={() => openHotelModal(member)}
                >
                  <p>Hotel:</p>
                  {renderHotelInfo()}
                </button>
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
            owned={flightModalParams.owned}
            onClose={closeFlightModal}
          />
        )}
        {hotelModalMember && (
          <AddHotelModal member={hotelModalMember} onClose={closeHotelModal} />
        )}
        {inviteModal && <InviteModal onClose={() => setInviteModal(false)} />}
      </div>
    )
  );
};

export default Overview;
