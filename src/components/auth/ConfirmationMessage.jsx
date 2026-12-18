/**
 * Confirmation Message Component
 * 
 * Displays a generic success message after password reset request.
 */

import React from 'react';
import '../../styles/auth/passwordReset.css';

const ConfirmationMessage = ({ message }) => {
  return (
    <div className="confirmation-message" role="alert" aria-live="polite">
      <div className="confirmation-icon">
        <svg 
          width="48" 
          height="48" 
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
      <p className="confirmation-text">{message}</p>
      <p className="confirmation-hint">
        If you don't see the email, check your spam folder or try again.
      </p>
    </div>
  );
};

export default ConfirmationMessage;
