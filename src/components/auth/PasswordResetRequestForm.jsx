/**
 * Password Reset Request Form Component
 * 
 * Form for requesting a password reset link via email.
 */

import React from 'react';
import EmailInput from './EmailInput';
import '../../styles/auth/passwordReset.css';

const PasswordResetRequestForm = ({
  email,
  error,
  touched,
  isLoading,
  onEmailChange,
  onEmailBlur,
  onSubmit
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="password-reset-form" noValidate>
      <div className="form-header">
        <h1 className="form-title">Reset Your Password</h1>
        <p className="form-description">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      <EmailInput
        value={email}
        onChange={onEmailChange}
        onBlur={onEmailBlur}
        error={error}
        touched={touched}
        disabled={isLoading}
        autoFocus={true}
      />

      <button
        type="submit"
        className="submit-button"
        disabled={isLoading || (touched && error)}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <>
            <span className="button-spinner" aria-hidden="true"></span>
            <span>Sending...</span>
          </>
        ) : (
          'Send Reset Link'
        )}
      </button>

      <div className="form-footer">
        <a href="/auth/login" className="back-to-login-link">
          Back to Login
        </a>
      </div>
    </form>
  );
};

export default PasswordResetRequestForm;
