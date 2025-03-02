import React from 'react';
import { useParams } from 'react-router';
import LeftNav from './SideNav';
import Overview from './Overview';
import Dates from './Dates';
import MapView from './MapView';

const Trip = () => {
  const params = useParams();
  const { view } = params;

  // Different Views
  const viewMap = new Map();
  viewMap.set('overview', <Overview />);
  viewMap.set('dates', <Dates />);
  viewMap.set('map', <MapView />);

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

  return (
    <div className="trip-screen">
      <div className="main-sidebar">
        <LeftNav view={view} />
      </div>
      {viewMap.get(view)}
    </div>
  );
};

export default Trip;
