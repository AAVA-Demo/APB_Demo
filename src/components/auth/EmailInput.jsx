/**
 * Email Input Component
 * 
 * Reusable email input field with validation and error display.
 */

import React from 'react';
import '../../styles/auth/passwordReset.css';

const EmailInput = ({ 
  value, 
  onChange, 
  onBlur,
  error, 
  touched,
  disabled = false,
  autoFocus = false 
}) => {
  const hasError = touched && error;

  return (
    <div className="form-group">
      <label htmlFor="email" className="form-label">
        Email Address
      </label>
      <input
        type="email"
        id="email"
        name="email"
        className={`form-input ${hasError ? 'form-input-error' : ''}`}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        autoFocus={autoFocus}
        placeholder="Enter your email address"
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={hasError ? 'email-error' : undefined}
      />
      {hasError && (
        <span id="email-error" className="form-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default EmailInput;
