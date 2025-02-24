import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Nav from './components/Nav';
import { subscribeToUser } from './services/auth';
import useStore from './store';
import Fallback from './components/Fallback';
import Trips from './components/Trips';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import SignUp from './components/SignUp';
// import SideNav from './components/SideNav';

const App = () => {
  const { setUser } = useStore(({ userSlice }) => userSlice);
  useEffect(() => {
    const unsubscribe = subscribeToUser(setUser);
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
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<Fallback />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
