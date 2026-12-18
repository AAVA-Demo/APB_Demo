import React from 'react';
import { Link } from 'react-router-dom';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm';
import '../styles/ForgotPassword.css';

function ForgotPassword() {
  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <h1>Reset Your Password</h1>
        <p className="subtitle">
          Enter your email address and we'll send you a link to reset your password.
        </p>
        
        <ForgotPasswordForm />
        
        <div className="back-to-login">
          <Link to="/login">← Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;