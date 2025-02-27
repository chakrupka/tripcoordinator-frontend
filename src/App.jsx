import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router';
import Nav from './components/Nav';
import { subscribeToUser } from './services/auth';
import useStore from './store';
import Fallback from './components/Fallback';
import Trips from './components/Trips';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Trip from './components/Trip';
import Dates from './components/Dates';
import CreateTrip from './components/CreateTrip';
import LeftNav from './components/SideNav';

// Layout Component that includes the Sidebar
const SidebarLayout = () => {
  return (
    <div className="app-container">
      <LeftNav />
      <div className="content">
        <Outlet /> {/* Child routes will be rendered here */}
      </div>
    </div>
  );
};

const App = () => {
  const { setAndFetchUser } = useStore(({ userSlice }) => userSlice);
  useEffect(() => {
    const unsubscribe = subscribeToUser(setAndFetchUser);
    return unsubscribe;
  }, []);

  return (
    <BrowserRouter>
      <Nav />
      {/* <SideNav /> */}
      <Routes>
        {/* Should probably move this to their own file at some point */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/trips/newtrip" element={<CreateTrip />} />
        <Route path="/trips/:tripId" element={<SidebarLayout />}>
          <Route path="overview" element={<Trip />} />
          <Route path="dates" element={<Dates />} />
        </Route>
        <Route path="*" element={<Fallback />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
