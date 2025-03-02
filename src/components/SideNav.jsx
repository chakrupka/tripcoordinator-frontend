/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import { Link } from 'react-router-dom';
import '../style.scss';
import CalendarIcon from './icon_components/CalendarIcon';
import OverviewIcon from './icon_components/OverviewIcon';
import MapIcon from './icon_components/MapIcon';
import LeaveGroupIcon from './icon_components/LeaveGroupIcon';

const LeftNav = () => {
  return (
    <nav className="left-nav">
      <div className="nav-main">
        <div className="nav-item">
          <Link to="/overview" className="icon-link">
            <div className="icon-wrapper">
              <OverviewIcon
                active="true"
                strokecolor="#2C2C2C"
                color="#2C2C2C"
              />
            </div>
          </Link>
          <Link to="/overview" className="nav-text">
            Overview
          </Link>
        </div>
        <div className="nav-item">
          <Link to="/dates-view" className="icon-link">
            <div className="icon-wrapper">
              <CalendarIcon
                active="true"
                strokecolor="#2C2C2C"
                color="#2C2C2C"
              />
            </div>
          </Link>
          <Link to="/dates" className="nav-text">
            Dates
          </Link>
        </div>
        <div className="nav-item">
          <Link to="/map-view" className="icon-link">
            <div className="icon-wrapper">
              <MapIcon
                active="true"
                strokecolor="#2C2C2C"
                color="#2C2C2C"
                fillcolor="#E8EFF5"
              />
            </div>
          </Link>
          <Link to="/map" className="nav-text">
            Map View
          </Link>
        </div>
      </div>
      <div className="nav-item leave">
        <Link to="/trips" className="icon-link">
          <div className="icon-wrapper">
            <LeaveGroupIcon
              active="true"
              strokecolor="#2C2C2C"
              color="#2C2C2C"
            />
          </div>
        </Link>
        <Link to="/trips" className="nav-text">
          Leave Group
        </Link>
      </div>
    </nav>
  );
};

export default LeftNav;
