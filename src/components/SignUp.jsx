import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import useStore from '../store';

const SignUp = () => {
  const { createUser, convertAnonymousUser } = useStore(
    (store) => store.userSlice,
  );
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [userDetails, setUserDetails] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
  });
  const [error, setError] = useState(null);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError(null);

    if (userDetails.password !== userDetails.confirmPassword) {
      setError('Passwords must match');
      return;
    }

    if (userDetails.password.length < 6) {
      setError('Passwords must be at least 6 characters');
      return;
    }

    try {
      if (searchParams.get('redirect')) {
        const user = await convertAnonymousUser(
          userDetails.email,
          userDetails.password,
          userDetails.firstName,
          userDetails.lastName,
          searchParams.get('redirect'),
        );
        if (user) {
          navigate(`/trips/${searchParams.get('redirect')}/overview`);
        }
      } else {
        const user = await createUser(
          userDetails.email,
          userDetails.password,
          userDetails.firstName,
          userDetails.lastName,
        );
        if (user) {
          navigate('/trips');
        }
      }
    } catch (err) {
      setError(
        'Make sure the email and password are valid and not already linked to an existing account',
      );
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Sign Up</h2>
        <form onSubmit={handleSignUp}>
          <input
            type="email"
            name="Email"
            autoComplete="on"
            placeholder="Email"
            value={userDetails.email}
            onChange={(e) =>
              setUserDetails({ ...userDetails, email: e.target.value })
            }
            required
          />
          <input
            type="password"
            name="Password"
            autoComplete="on"
            placeholder="Password"
            value={userDetails.password}
            onChange={(e) =>
              setUserDetails({ ...userDetails, password: e.target.value })
            }
            required
          />
          <input
            type="password"
            name="Confirm password"
            autoComplete="on"
            placeholder="Confirm password"
            value={userDetails.confirmPassword}
            onChange={(e) =>
              setUserDetails({
                ...userDetails,
                confirmPassword: e.target.value,
              })
            }
            required
          />
          <input
            type="text"
            name="First name"
            autoComplete="on"
            autoCapitalize="words"
            placeholder="First name"
            value={userDetails.firstName}
            onChange={(e) =>
              setUserDetails({
                ...userDetails,
                firstName: e.target.value,
              })
            }
            required
          />
          <input
            type="text"
            name="Last name"
            autoCapitalize="words"
            autoComplete="on"
            placeholder="Last name"
            value={userDetails.lastName}
            onChange={(e) =>
              setUserDetails({
                ...userDetails,
                lastName: e.target.value,
              })
            }
            required
          />
          <button type="submit">Sign Up</button>
        </form>
        {error && <p className="login-error">{error}</p>}
        <p className="login-footer">
          Already have an account?&nbsp;
          <a href="/login">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
