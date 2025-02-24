import React from 'react';
import { Link, useNavigate } from 'react-router';
import useStore from '../store';

const Nav = () => {
  const { user, signOut } = useStore(({ userSlice }) => userSlice);
  const navigate = useNavigate();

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
        <Link to="/trips">My Trips</Link>
        <button type="button" onClick={handleLogOut}>
          Sign Out
        </button>
      </div>
    );
  };

  return (
    <nav>
      <Link to="/">Trip Coordinator</Link>
      {renderOptions()}
    </nav>
  );
};

export default Nav;
