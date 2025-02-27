import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import useStore from '../store';
import ProgressBar from './Stepper';
import LeftNav from './SideNav';

const Trip = () => {
  const { user } = useStore((store) => store.userSlice);
  const { current, getTrip, setTrip } = useStore((store) => store.tripSlice);
  const params = useParams();

  useEffect(() => {
    if (user) {
      getTrip(params.tripId);
    }
    return setTrip(null);
  }, [params.tripId, user]);

  /*
  Populate the members carousel for styling purposes
   1. Uncomment
   2. add useState to React imports
   3. change current.members.map to testMembers.map below
  */
  // const [testMembers, setTestMembers] = useState([]);
  // useEffect(() => {
  //   if (current) {
  //     const filledArray = new Array(10).fill(current.members[0]);
  //     setTestMembers(filledArray);
  //   }
  // }, [current]);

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

  const renderFlightInfo = (member) => {
    if (member.flight) {
      return <div className="flight-info">{/* once we have api set */}</div>;
    } else {
      return (
        <div className="no-flight-info">Has not submitted flight info</div>
      );
    }
  };

  const renderMemberName = (member) => {
    const isUser = member.profile._id === user._id;
    if (isUser) {
      return (
        <div className="trip-member-name" id="user">
          You
        </div>
      );
    }
    return (
      <div className="trip-member-name">
        {member.profile.firstName} {member.profile.lastName.slice(0, 1)}.
      </div>
    );
  };

  return current ? (
    <div className="trip-screen">
      <div className="main-sidebar">
        <LeftNav />
      </div>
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
                <div className="member-status">
                  Status: {renderStatus(member)}
                </div>
                <div className="arrival-departure">
                  Arrival:{renderFlightInfo(member)}
                </div>
                <div className="arrival-departure">
                  Departure:{renderFlightInfo(member)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ) : (
    <div>Loading</div>
  );
};

export default Trip;
