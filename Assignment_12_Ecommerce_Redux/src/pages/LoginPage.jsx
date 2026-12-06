import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Lock, LogIn, UserCheck } from 'lucide-react';
import {
  loginUser,
  selectIsAuthenticated,
  selectAuthStatus,
  selectAuthError,
  clearAuthError
} from '../features/auth/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);

  const [username, setUsername] = useState('sukanta.dev');
  const [password, setPassword] = useState('redux2026');
  const [rememberMe, setRememberMe] = useState(true);

  const redirectTo = location.state?.from || '/checkout';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ username, password, rememberMe }));
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-badge">
            <Lock size={22} />
          </div>
          <h1>Simulated Member Sign In</h1>
          <p>
            Protected views (Checkout & Order History) require an active Redux auth session.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="form-stack">
          <label className="field">
            <span>Username or Email</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter any username"
              required
            />
          </label>

          <label className="field">
            <span>Password (min 4 characters)</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Persist session in localStorage</span>
          </label>

          {error && <div className="error-banner">{error}</div>}

          <button type="submit" className="btn-primary-full" disabled={status === 'loading'}>
            <LogIn size={16} />
            {status === 'loading' ? 'Signing in...' : 'Sign In & Continue'}
          </button>
        </form>

        <div className="demo-note">
          <UserCheck size={15} />
          <span>Demo credentials are pre-filled so you can test protected checkout immediately.</span>
        </div>
      </div>
    </div>
  );
}
