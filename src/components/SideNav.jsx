// /* eslint-disable import/no-extraneous-dependencies */
// import React from 'react';
// import { Link } from 'react-router-dom';
// import '../style.scss';
// import CalendarIcon from './icon_components/CalendarIcon';
// import OverviewIcon from './icon_components/OverviewIcon';
// import MapIcon from './icon_components/MapIcon';
// import LeaveGroupIcon from './icon_components/LeaveGroupIcon';

// const LeftNav = () => {
//   return (
//     <nav className="left-nav">
//       <div className="nav-main">
//         <div className="nav-item">
//           <Link to="/overview" className="icon-link">
//             <div className="icon-wrapper">
//               <OverviewIcon
//                 active="true"
//                 strokecolor="#2C2C2C"
//                 color="#2C2C2C"
//               />
//             </div>
//           </Link>
//           <Link to="/overview" className="nav-text">
//             Overview
//           </Link>
//         </div>
//         <div className="nav-item">
//           <Link to="/dates-view" className="icon-link">
//             <div className="icon-wrapper">
//               <CalendarIcon
//                 active="true"
//                 strokecolor="#2C2C2C"
//                 color="#2C2C2C"
//               />
//             </div>
//           </Link>
//           <Link to="/dates" className="nav-text">
//             Dates
//           </Link>
//         </div>
//         <div className="nav-item">
//           <Link to="/map-view" className="icon-link">
//             <div className="icon-wrapper">
//               <MapIcon
//                 active="true"
//                 strokecolor="#2C2C2C"
//                 color="#2C2C2C"
//                 fillcolor="#E8EFF5"
//               />
//             </div>
//           </Link>
//           <Link to="/map" className="nav-text">
//             Map View
//           </Link>
//         </div>
//       </div>
//       <div className="nav-item leave">
//         <Link to="/trips" className="icon-link">
//           <div className="icon-wrapper">
//             <LeaveGroupIcon
//               active="true"
//               strokecolor="#2C2C2C"
//               color="#2C2C2C"
//             />
//           </div>
//         </Link>
//         <Link to="/trips" className="nav-text">
//           Leave Group
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default LeftNav;

/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate, useParams } from 'react-router';
import '../style.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPersonWalkingArrowRight,
  faArrowRightToBracket,
} from '@fortawesome/free-solid-svg-icons';
import useStore from '../store';
import CalendarIcon from './icon_components/CalendarIcon';
import OverviewIcon from './icon_components/OverviewIcon';
import MapIcon from './icon_components/MapIcon';
// import LeaveGroupIcon from './icon_components/LeaveGroupIcon';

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
        <div className="nav-item">
          <Link to="./../overview" className="icon-link">
            <div className="icon-wrapper">
              <OverviewIcon
                active={view === 'overview' ? 'true' : 'false'}
                strokecolor={view === 'overview' ? '#1d5d9b' : '#2C2C2C'}
                color={view === 'overview' ? '#1d5d9b' : '#2C2C2C'}
              />
            </div>
          </Link>
          <Link to="./../overview" className="nav-text">
            Overview
          </Link>
        </div>
        <div className="nav-item">
          <Link to="./../dates" className="icon-link">
            <div className="icon-wrapper">
              <CalendarIcon
                active={view === 'dates' ? 'true' : 'false'}
                strokecolor={view === 'dates' ? '#1d5d9b' : '#2C2C2C'}
                color={view === 'dates' ? '#1d5d9b' : '#2C2C2C'}
              />
            </div>
          </Link>
          <Link to="./../dates" className="nav-text">
            Dates
          </Link>
        </div>
        <div className="nav-item">
          <Link to="./../map" className="icon-link">
            <div className="icon-wrapper">
              <MapIcon
                active={view === 'map' ? 'true' : 'false'}
                strokecolor={view === 'map' ? '#1d5d9b' : '#2C2C2C'}
                color={view === 'map' ? '#1d5d9b' : '#2C2C2C'}
                fillcolor="#E8EFF5"
              />
            </div>
          </Link>
          <Link to="./../map" className="nav-text">
            Map View
          </Link>
        </div>
      </div>
      {/* <div className="nav-item leave">
        <Link to="/#" className="icon-link">
          <div className="icon-wrapper">
            <LeaveGroupIcon
              // Optionally, you can decide whether to use view for the Leave Group as well
              active={view === 'leave' ? 'true' : 'false'}
              strokecolor="#2C2C2C"
              color="#2C2C2C"
            />
          </div>
        </Link>
        <Link to="/trips" className="nav-text">
          Leave Group
        </Link>
      </div> */}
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
