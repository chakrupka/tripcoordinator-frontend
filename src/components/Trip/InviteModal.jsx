import React, { useState, useRef } from 'react';
import useStore from '../../store';
import UsersApi from '../../services/users';

const InviteModal = ({ onClose }) => {
  const { current, inviteMemberByEmail } = useStore((store) => store.tripSlice);
  const { user } = useStore((store) => store.userSlice);
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchedUser, setSearchedUser] = useState(null);
  const errorTimeoutRef = useRef(null);

  const flashError = (errorMessage) => {
    setError(errorMessage);
    if (errorTimeoutRef.current) {
      clearTimeout(errorTimeoutRef.current);
    }
    errorTimeoutRef.current = setTimeout(() => {
      setError(null);
    }, 2000);
  };

  // https://stackoverflow.com/a/9204568
  const validateEmail = (emailString) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(emailString);
  };

  const handleSearchUser = async () => {
    if (!email.length || !validateEmail(email)) {
      flashError('You must enter a valid email');
      return;
    } else if (email === user.email) {
      flashError('Email must not be your own');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const fetchedUserResponse = await UsersApi.fetchUserByEmail(email);
      if (!fetchedUserResponse) {
        flashError('User not found');
      } else {
        setSearchedUser(fetchedUserResponse);
      }
    } catch (err) {
      flashError('Error fetching user');
    }
    setLoading(false);
  };

  const handleAddToTrip = async () => {
    try {
      await inviteMemberByEmail(current._id, email);
      onClose();
    } catch (err) {
      flashError('Failed to add user. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" id="invite">
        <h2>Add To Trip</h2>
        <hr />
        <div className="modal-lookup">
          <h3>User lookup</h3>
          <input
            // name="email"
            type="email"
            className="modal-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearchUser();
              }
            }}
          />
          <button
            type="button"
            className="modal-btn"
            onClick={handleSearchUser}
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search User'}
          </button>
          {error && (
            <p className="modal-error" id="invite">
              {error}
            </p>
          )}
          {searchedUser && (
            <div className="user-preview">
              {searchedUser.firstName} {searchedUser.lastName}
            </div>
          )}
        </div>
        <div className="view-controls">
          <button type="button" className="modal-btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={`modal-btn ${!searchedUser ? 'disabled' : ''}`}
            onClick={handleAddToTrip}
          >
            Add user
          </button>
        </div>
      </div>
    </div>
  );
};

export default InviteModal;
