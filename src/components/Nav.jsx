import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import useStore from '../store';

const Nav = () => {
  const { user, signOut } = useStore((store) => store.userSlice);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogOut = async () => {
    const signedOut = await signOut();
    if (signedOut) {
      navigate('/');
    }
  };

  const renderOptions = () => {
    if (!user) {
      return (
        <Link
          style={user === undefined ? { visibility: 'hidden' } : {}}
          to="/login"
        >
          Sign In
        </Link>
      );
    }
    return (
      <div>
        {location.pathname !== '/trips' && <Link to="/trips">My Trips</Link>}
        <button type="button" onClick={handleLogOut}>
          Sign Out
        </button>
      </div>
    );
  };

  return (
    <nav className={`nav ${location.pathname === '/' ? 'nav--landing' : ''}`}>
      <Link to="/">TripTies</Link>
      {renderOptions()}
    </nav>
  );
};

export default Nav;
