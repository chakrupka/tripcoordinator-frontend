import React from 'react';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router';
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
  const { user, anonymous } = useStore((store) => store.userSlice);
  const { view } = useParams();

  const renderTripAction = () => {
    if (user === undefined) {
      return null;
    } else if (anonymous) {
      return (
        <>
          <FontAwesomeIcon icon={faArrowRightToBracket} />
          <p>Join Group</p>
        </>
      );
    } else {
      return (
        <>
          <FontAwesomeIcon icon={faPersonWalkingArrowRight} />
          <p>Leave Group</p>
        </>
      );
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
      <Link className="nav-item leave" to="/#">
        {renderTripAction()}
      </Link>
    </nav>
  );
};

export default LeftNav;
