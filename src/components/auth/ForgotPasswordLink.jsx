/**
 * Forgot Password Link Component
 * 
 * Link displayed on login page to navigate to password reset request page.
 * Conditionally rendered based on feature flag.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useFeatureFlag } from '../../hooks/useFeatureFlag';
import '../../styles/auth/passwordReset.css';

const ForgotPasswordLink = () => {
  const isPasswordResetEnabled = useFeatureFlag('password_reset_self_service');

  if (!isPasswordResetEnabled) {
    return null;
  }

  return (
    <div className="forgot-password-link-container">
      <Link 
        to="/auth/forgot-password" 
        className="forgot-password-link"
        aria-label="Reset your password"
      >
        Forgot password?
      </Link>
    </div>
  );
};

export default ForgotPasswordLink;
