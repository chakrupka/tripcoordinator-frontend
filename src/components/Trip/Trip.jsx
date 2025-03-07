import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import LeftNav from './LeftNav';
import Overview from './Overview';
import Dates from './Dates';
import MapView from './MapView';
import AuthApi from '../../services/auth';
import useStore from '../../store';
// import LeftNav from '../SideNav';

const Trip = () => {
  const { user, anonymous } = useStore((store) => store.userSlice);
  const { tripId, view } = useParams();
  const [searchParams] = useSearchParams();
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const viewMap = {
    overview: <Overview />,
    dates: <Dates />,
    map: <MapView />,
  };

  useEffect(() => {
    if (!view || !viewMap[view]) {
      if (searchParams.get('sharing')) {
        navigate(`/trips/${tripId}/overview?sharing=true`);
      } else {
        navigate(`/trips/${tripId}/overview`);
      }
    }
  }, [view]);

  useEffect(() => {
    if (user === null && !anonymous && searchParams.get('sharing')) {
      AuthApi.signInAnonymousUser();
    }
  }, [user, searchParams]);

  const renderForceSignUp = () => {
    return (
      showPopup && (
        <div className="trip-sign-up">
          <div className="encourager-title">One moment!</div>
          <div className="encourager-text">
            You need to sign in to get full access to this trip.
          </div>
          <div className="options">
            <button
              type="button"
              className="trip-stay"
              onClick={(e) => {
                e.stopPropagation();
                setShowPopup(false);
              }}
            >
              Keep looking
            </button>
            <Link className="trip-sign-in" to={`/login?redirect=${tripId}`}>
              Sign in
            </Link>
          </div>
        </div>
      )
    );
  };

  const renderControlledView = () => {
    if (anonymous) {
      return (
        <div
          className="trip-prevent-access"
          role="button"
          tabIndex={0}
          onClick={() => setShowPopup(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setShowPopup(true);
            }
          }}
        >
          {renderForceSignUp()}
          {viewMap[view]}
        </div>
      );
    }
    return viewMap[view];
  };

  return (
    <div className="trip-screen">
      {/* {view && <LeftNav view={view} />} */}
      {view && <LeftNav view={view} />}
      {renderControlledView()}
    </div>
  );
};

export default Trip;
