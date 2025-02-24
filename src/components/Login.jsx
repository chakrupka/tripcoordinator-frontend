import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';

const Login = () => {
  const { user, signIn } = useStore(({ userSlice }) => userSlice);
  const navigate = useNavigate();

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
      const signedInUser = await signIn(email, password);
      if (signedInUser) {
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
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        {error && <p className="login-error">{error}</p>}
        <p className="login-footer">
          Don&apos;t have an account?&nbsp;
          <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
