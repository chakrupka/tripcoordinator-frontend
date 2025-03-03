/* eslint-disable import/no-extraneous-dependencies */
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
} from '@fortawesome/free-solid-svg-icons';

const LeftNav = () => {
  const params = useParams();
  const { view } = params;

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
        <FontAwesomeIcon icon={faPersonWalkingArrowRight} />
        <p>Leave Group</p>
      </Link>
    </nav>
  );
};

export default LeftNav;
