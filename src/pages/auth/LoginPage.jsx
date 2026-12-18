/**
 * Login Page
 * 
 * Login page with forgot password link (feature flag controlled).
 */

import React, { useState } from 'react';
import ForgotPasswordLink from '../../components/auth/ForgotPasswordLink';
import '../../styles/auth/passwordReset.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Login logic to be implemented
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-header">
              <h1 className="form-title">Sign In</h1>
              <p className="form-description">Enter your credentials to access your account</p>
            </div>

            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                id="login-email"
                name="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="login-password"
                name="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Forgot Password Link - Feature Flag Controlled */}
            <ForgotPasswordLink />

            <button type="submit" className="submit-button">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
