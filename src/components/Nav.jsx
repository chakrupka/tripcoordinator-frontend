import React from 'react';
import { Link, useNavigate } from 'react-router';
import useStore from '../store';

const Nav = () => {
  const { user, signOut } = useStore(({ userSlice }) => userSlice);
  const navigate = useNavigate();

  const handleLogOut = async () => {
    await signOut();
    if (!user) {
      navigate('/');
    }
  };

  const renderOptions = () => {
    if (!user) {
      return (
        <Link
          className="navButton"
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
      <Link className="navButton" to="/">Trip Coordinator</Link>
      {renderOptions()}
    </nav>
  );
};

export default Nav;
