import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ResetPasswordForm from '../components/auth/ResetPasswordForm';
import NotificationMessage from '../components/common/NotificationMessage';
import authService from '../services/authService';
import '../styles/ResetPassword.css';

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [validating, setValidating] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const validateToken = async () => {
      try {
        const result = await authService.validateResetToken(token);
        setTokenValid(result.valid);
        if (!result.valid) {
          setError('This password reset link is invalid or has expired.');
        }
      } catch (err) {
        setError('Unable to validate reset link. Please try again.');
      } finally {
        setValidating(false);
      }
    };

    validateToken();
  }, [token]);

  if (validating) {
    return (
      <div className="reset-password-container">
        <div className="reset-password-card">
          <div className="loading">Validating reset link...</div>
        </div>
      </div>
    );
  }

  if (!tokenValid) {
    return (
      <div className="reset-password-container">
        <div className="reset-password-card">
          <NotificationMessage type="error" message={error} />
          <div className="action-links">
            <Link to="/forgot-password" className="btn btn-primary">
              Request New Reset Link
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reset-password-container">
      <div className="reset-password-card">
        <h1>Create New Password</h1>
        <p className="subtitle">
          Please enter your new password below.
        </p>
        
        <ResetPasswordForm token={token} />
      </div>
    </div>
  );
}

export default ResetPassword;