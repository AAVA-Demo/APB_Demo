import React from 'react';
import { AUTH_MESSAGES } from '../../constants/authMessages';
import './PasswordResetConfirmation.css';

/**
 * Password Reset Confirmation Component
 * 
 * Displays confirmation message after password reset request submission.
 * Shows generic message for security (prevents email enumeration).
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.email - Email address submitted (for display only)
 * @returns {JSX.Element} Confirmation message
 */
const PasswordResetConfirmation = ({ email }) => {
  return (
    <div className="password-reset-confirmation">
      <div className="confirmation-icon">
        <svg 
          width="64" 
          height="64" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>
      
      <h2 className="confirmation-title">Check Your Email</h2>
      
      <p className="confirmation-message">
        {AUTH_MESSAGES.PASSWORD_RESET_REQUESTED}
      </p>
      
      {email && (
        <p className="confirmation-email">
          We've sent instructions to <strong>{email}</strong>
        </p>
      )}
      
      <div className="confirmation-details">
        <ul>
          <li>The reset link will expire in 30 minutes</li>
          <li>Check your spam folder if you don't see the email</li>
          <li>You can request a new link if needed</li>
        </ul>
      </div>
      
      <div className="confirmation-actions">
        <a href="/auth/login" className="btn-secondary">
          Back to Login
        </a>
      </div>
    </div>
  );
};

export default PasswordResetConfirmation;