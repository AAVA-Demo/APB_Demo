import React from 'react';
import PasswordResetRequestForm from '../../components/auth/PasswordResetRequestForm';
import './PasswordResetRequestPage.css';

/**
 * Password Reset Request Page
 * 
 * Main page component for password reset request flow.
 * Displays form for users to request password reset link via email.
 * 
 * Route: /auth/forgot-password
 * Access: Public (no authentication required)
 * 
 * @component
 * @returns {JSX.Element} Password reset request page
 */
const PasswordResetRequestPage = () => {
  return (
    <div className="password-reset-request-page">
      <div className="password-reset-container">
        <div className="password-reset-header">
          <h1>Reset Your Password</h1>
          <p className="subtitle">
            Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>
        
        <PasswordResetRequestForm />
        
        <div className="password-reset-footer">
          <p>
            Remember your password?{' '}
            <a href="/auth/login" className="login-link">
              Back to Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PasswordResetRequestPage;