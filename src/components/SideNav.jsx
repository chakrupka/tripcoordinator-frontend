/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import { Link } from 'react-router-dom';
import '../style.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLayerGroup, faCalendar, faMap, faPersonWalkingArrowRight } from '@fortawesome/free-solid-svg-icons';

const LeftNav = () => {
  return (
    <nav className="left-nav">
      <div className="nav-main">
        <Link to="./../overview" className="nav-item">
          <FontAwesomeIcon
            icon={faLayerGroup}
          />
          <p>Overview</p>
        </Link>
        <Link to="./../dates" className="nav-item">
          <FontAwesomeIcon
            icon={faCalendar}
          />
          <p>Dates</p>
        </Link>
        <Link to="./../map" className="nav-item">
          <FontAwesomeIcon
            icon={faMap}
          />
          <p>Map View</p>
        </Link>
      </div>
      <Link className="nav-item leave" to="/#">
        <FontAwesomeIcon
          icon={faPersonWalkingArrowRight}
        />
        <p>Leave Group</p>
      </Link>

    </nav>
  );
};

export default LeftNav;
