import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import useStore from '../store';
import LeftNav from './SideNav';
import Overview from './Trip/Overview';
import Dates from './Trip/Dates';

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

  const params = useParams();
  const { tripId, view } = params;

  const viewMap = {
    overview: <Overview />,
    dates: <Dates />,
    map: <div>Loading</div>,
  };

  useEffect(() => {
    if (!view || !viewMap[view]) {
      navigate(`/trips/${tripId}/overview`);
    }
  }, [view]);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError(null);

    if (userDetails.password !== userDetails.confirmPassword) {
      setError('Passwords must match');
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
      setError('Make sure email and password meet requirements.');
    }
  };

  return (
    <div className="login-page">
      {view && <LeftNav view={view} />}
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
