import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Nav from './components/Nav';
import firebaseAuth from './services/auth';
import useStore from './store';
import Fallback from './components/Fallback';
import Trips from './components/Trips';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
// import SideNav from './components/SideNav';

const App = () => {
  const { setUser } = useStore(({ userSlice }) => userSlice);
  useEffect(() => {
    const unsubscribe = firebaseAuth.subscribeToUser(setUser);
    return unsubscribe;
  }, []);

  return (
    <BrowserRouter>
      <Nav />
      {/* <SideNav /> */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Fallback />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
