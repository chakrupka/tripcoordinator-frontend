import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import useStore from '../store';

const Login = () => {
  const { user, signIn, signInAndJoinTrip } = useStore(
    (store) => store.userSlice,
  );
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      navigate('/trips');
    }
  }, [user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const tripId = searchParams.get('redirect');
      if (tripId) {
        await signInAndJoinTrip(email, password, tripId);
        navigate(`/trips/${tripId}/overview`);
      } else {
        await signIn(email, password);
        navigate('/trips');
      }
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Sign In</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="Email"
            placeholder="Email"
            autoComplete="on"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            name="Password"
            placeholder="Password"
            autoComplete="on"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        {error && <p className="login-error">{error}</p>}
        <p className="login-footer">
          Don&apos;t have an account?&nbsp;
          <a
            href={
              searchParams.get('redirect')
                ? `/signup?redirect=${searchParams.get('redirect')}`
                : '/signup'
            }
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
