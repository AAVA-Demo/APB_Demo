/**
 * Forgot Password Page
 * 
 * Main page component for password reset request flow.
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PasswordResetRequestForm from '../../components/auth/PasswordResetRequestForm';
import ConfirmationMessage from '../../components/auth/ConfirmationMessage';
import { usePasswordResetRequest } from '../../hooks/usePasswordResetRequest';
import { useFeatureFlag } from '../../hooks/useFeatureFlag';
import '../../styles/auth/passwordReset.css';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const isPasswordResetEnabled = useFeatureFlag('password_reset_self_service');
  
  const {
    email,
    error,
    touched,
    isLoading,
    isSuccess,
    successMessage,
    handleEmailChange,
    handleEmailBlur,
    handleSubmit
  } = usePasswordResetRequest();

  // Redirect if feature is disabled
  useEffect(() => {
    if (!isPasswordResetEnabled) {
      navigate('/auth/login');
    }
  }, [isPasswordResetEnabled, navigate]);

  if (!isPasswordResetEnabled) {
    return null;
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          {isSuccess ? (
            <ConfirmationMessage message={successMessage} />
          ) : (
            <PasswordResetRequestForm
              email={email}
              error={error}
              touched={touched}
              isLoading={isLoading}
              onEmailChange={handleEmailChange}
              onEmailBlur={handleEmailBlur}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
