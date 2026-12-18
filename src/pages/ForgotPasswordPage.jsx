import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import AlertMessage from '../components/common/AlertMessage';
import EmailInput from '../components/auth/EmailInput';
import { requestPasswordReset } from '../services/authService';
import '../styles/auth.css';

/**
 * ForgotPasswordPage Component
 * 
 * Allows users to request a password reset link by entering their email address.
 * Implements security best practices including generic responses to prevent email enumeration.
 * 
 * @component
 * @implements FR-002: Reset Request Form
 * @implements FR-005: Generic Confirmation Message
 * @implements AC-1, AC-3, AC-6
 */
const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleEmailChange = (value, validationError) => {
    setEmail(value);
    setEmailError(validationError);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    if (emailError) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Call password reset API
      await requestPasswordReset(email);
      
      // FR-005: Display generic confirmation message
      // This message is shown regardless of whether the email exists
      setSubmitted(true);
    } catch (err) {
      // Handle errors (rate limiting, server errors, etc.)
      if (err.response?.status === 429) {
        setError('Too many requests. Please try again later.');
      } else if (err.response?.status === 404) {
        setError('This service is currently unavailable. Please try again later.');
      } else {
        setError('An error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="success-icon">✓</div>
          <h1 className="auth-title">Check Your Email</h1>
          
          {/* FR-005: Generic confirmation message - no email enumeration */}
          <AlertMessage 
            type="info" 
            message="If an account exists for this email address, a password reset link has been sent. Please check your inbox and spam folder."
          />
          
          <p className="auth-text">
            The link will expire in 30 minutes for security reasons.
          </p>
          
          <div className="auth-actions">
            <Link to="/login" className="link-button">
              Return to Sign In
            </Link>
          </div>
          
          <p className="auth-help-text">
            Didn't receive an email? Check your spam folder or{' '}
            <button 
              onClick={() => setSubmitted(false)} 
              className="link-button-inline"
            >
              try again
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Reset Your Password</h1>
        <p className="auth-subtitle">
          Enter your email address and we'll send you a link to reset your password.
        </p>
        
        {error && <AlertMessage type="error" message={error} />}
        
        <form onSubmit={handleSubmit} className="auth-form">
          {/* FR-002: Email input with inline validation */}
          <EmailInput
            value={email}
            onChange={handleEmailChange}
            error={emailError}
            disabled={loading}
            autoFocus
          />

          {/* FR-002: Send reset link button */}
          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            loading={loading}
            disabled={!!emailError || !email}
          >
            Send Reset Link
          </Button>
        </form>

        <div className="auth-footer">
          <Link to="/login" className="link-button">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;