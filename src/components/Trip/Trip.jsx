import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
// import LeftNav from './LeftNav';
import SideNav from '../SideNav';
import Overview from './Overview';
import Dates from './Dates';

const Trip = () => {
  const params = useParams();
  const navigate = useNavigate();
  const { tripId, view } = params;

  const viewMap = {
    overview: <Overview />,
    dates: <Dates />,
    map: <div>Loading</div>,
  };

  useEffect(() => {
    if (!view || !viewMap[view]) {
      navigate(`/trips/${tripId}/overview`);
    }
  }, [view]);

  return (
    <div className="trip-screen">
      {/* {view && <LeftNav view={view} />} */}
      {view && <SideNav view={view} />}
      {viewMap[view]}
    </div>
  );
};

export default Trip;
