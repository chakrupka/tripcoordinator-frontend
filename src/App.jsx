/* eslint-disable import/no-named-as-default */
/* eslint-disable import/no-named-as-default-member */
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Nav from './components/Nav';
import AuthApi from './services/auth';
import useStore from './store';
import Fallback from './components/Fallback';
import Trips from './components/Trips';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Trip from './components/Trip/Trip';
import CreateTrip from './components/CreateTrip';

const App = () => {
  const { setAndFetchUser } = useStore(({ userSlice }) => userSlice);
  useEffect(() => {
    const unsubscribe = AuthApi.subscribeToUser(setAndFetchUser);
    return unsubscribe;
  }, []);

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/trips/newtrip" element={<CreateTrip />} />
        <Route path="/trips/:tripId" element={<Trip />} />
        <Route path="/trips/:tripId/:view" element={<Trip />} />
        <Route path="*" element={<Fallback />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
