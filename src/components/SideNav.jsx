/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import { Link } from 'react-router-dom';
import '../style.scss';

const LeftNav = () => {
  return (
    <nav className="left-nav">
      <div className="nav-main">
        <div className="nav-item">
          <Link to="/overview-logo">
            <img
              src="/path/to/overview-logo.png"
              alt="Overview Logo"
              className="nav-logo"
            />
          </Link>
          <Link to="/overview" className="nav-text">
            Overview
          </Link>
        </div>
        <div className="nav-item">
          <Link to="/dates-logo">
            <img
              src="/path/to/dates-logo.png"
              alt="Dates Logo"
              className="nav-logo"
            />
          </Link>
          <Link to="/dates" className="nav-text">
            Dates
          </Link>
        </div>
        <div className="nav-item">
          <Link to="/map-logo">
            <img
              src="/path/to/map-logo.png"
              alt="Map Logo"
              className="nav-logo"
            />
          </Link>
          <Link to="/map" className="nav-text">
            Map View
          </Link>
        </div>
      </div>
      <div className="nav-item leave">
        <Link to="/leave-logo">
          <img
            src="/path/to/leave-logo.png"
            alt="Leave Group Logo"
            className="nav-logo"
          />
        </Link>
        <Link to="/trips" className="nav-text">
          Leave Group
        </Link>
      </div>
    </nav>
  );
};

export default LeftNav;
