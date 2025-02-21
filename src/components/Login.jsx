import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';

const Login = () => {
  const { signIn } = useStore((state) => state.userSlice);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const user = await signIn(email, password);
      if (user) {
        navigate('/trips');
      }
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Sign In</h2>
        {error && <p className="login-error">{error}</p>}
        <form className="login-form" onSubmit={handleLogin}>
          <input
            className="login-input login-email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="login-input login-password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="login-button" type="submit">Login</button>
        </form>
        <p className="login-footer">
          Don&apos;t have an account? <a className="login-signup-link" href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
