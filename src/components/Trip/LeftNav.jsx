import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate, useParams } from 'react-router';
import '../../style.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLayerGroup,
  faCalendarDays,
  faMap,
  faPersonWalkingArrowRight,
  faArrowRightToBracket,
} from '@fortawesome/free-solid-svg-icons';
import useStore from '../../store';

const LeftNav = () => {
  const { user, anonymous, leaveTrip } = useStore((store) => store.userSlice);
  const { current } = useStore((store) => store.tripSlice);
  const { view } = useParams();
  const navigate = useNavigate();

  const handleLeaveJoin = async () => {
    if (anonymous) {
      navigate(`/login?redirect=${current._id}`);
    } else {
      await leaveTrip(current._id);
      navigate('/trips');
    }
  };

  return (
    <nav className="left-nav">
      <div className="nav-main">
        <Link
          style={{ color: view === 'overview' ? '#1d5d9b' : 'black' }}
          to="./../overview"
          className="nav-item"
        >
          <FontAwesomeIcon icon={faLayerGroup} />
          <p>Overview</p>
        </Link>
        <Link
          style={{ color: view === 'dates' ? '#1d5d9b' : 'black' }}
          to="./../dates"
          className="nav-item"
        >
          <FontAwesomeIcon icon={faCalendarDays} />
          <p>Dates</p>
        </Link>
        <Link
          style={{ color: view === 'map' ? '#1d5d9b' : 'black' }}
          to="./../map"
          className="nav-item"
        >
          <FontAwesomeIcon icon={faMap} />
          <p>Map View</p>
        </Link>
      </div>
      <button
        type="button"
        className="nav-item leave"
        onClick={handleLeaveJoin}
      >
        {user === undefined ? null : (
          <>
            <FontAwesomeIcon
              icon={
                anonymous ? faArrowRightToBracket : faPersonWalkingArrowRight
              }
            />
            <p>{anonymous ? 'Join Trip' : 'Leave Trip'}</p>
          </>
        )}
      </button>
    </nav>
  );
};

export default LeftNav;
