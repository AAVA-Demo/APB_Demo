import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import AlertMessage from '../components/common/AlertMessage';
import { useFeatureFlag } from '../hooks/useFeatureFlag';
import '../styles/auth.css';

/**
 * LoginPage Component
 * 
 * Displays the login form with optional "Forgot password?" link
 * based on the password_reset_self_service feature flag.
 * 
 * @component
 * @implements FR-001: Forgot Password Link
 */
const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Feature flag check for password reset functionality
  const isPasswordResetEnabled = useFeatureFlag('password_reset_self_service');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Login logic would go here
      // This is a placeholder for the existing login implementation
      console.log('Login attempt:', { email });
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Sign In</h1>
        
        {error && <AlertMessage type="error" message={error} />}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="form-input"
            />
          </div>

          {/* FR-001: Forgot Password Link - Conditional rendering based on feature flag */}
          {isPasswordResetEnabled && (
            <div className="form-footer">
              <Link to="/forgot-password" className="forgot-password-link">
                Forgot password?
              </Link>
            </div>
          )}

          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            loading={loading}
          >
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;