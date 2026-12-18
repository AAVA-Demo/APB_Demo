/**
 * Password Reset Request Hook
 * 
 * Custom hook for managing password reset request form state and submission.
 */

import { useState } from 'react';
import { validateEmail } from '../utils/validation/emailValidator';
import { requestPasswordReset } from '../services/auth/passwordResetService';

export const usePasswordResetRequest = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    // Clear error when user starts typing
    if (error && touched) {
      setError('');
    }
  };

  const handleEmailBlur = () => {
    setTouched(true);
    const validationError = validateEmail(email);
    setError(validationError || '');
  };

  const handleSubmit = async () => {
    // Mark as touched
    setTouched(true);

    // Validate email
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    // Clear any previous errors
    setError('');
    setIsLoading(true);

    try {
      const response = await requestPasswordReset(email.trim().toLowerCase());
      
      // Success - show confirmation
      setIsSuccess(true);
      setSuccessMessage(
        response.message || 
        'If an account exists for this email, a reset link has been sent.'
      );
    } catch (err) {
      // Handle errors
      if (err.status === 400) {
        setError(err.message || 'Please provide a valid email address.');
      } else if (err.status === 404) {
        setError('This feature is currently unavailable. Please try again later.');
      } else if (err.status === 429) {
        // Rate limited - but show generic message for security
        setIsSuccess(true);
        setSuccessMessage('If an account exists for this email, a reset link has been sent.');
      } else {
        // Generic error - show success for security
        setIsSuccess(true);
        setSuccessMessage('If an account exists for this email, a reset link has been sent.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setEmail('');
    setError('');
    setTouched(false);
    setIsLoading(false);
    setIsSuccess(false);
    setSuccessMessage('');
  };

  return {
    email,
    error,
    touched,
    isLoading,
    isSuccess,
    successMessage,
    handleEmailChange,
    handleEmailBlur,
    handleSubmit,
    reset
  };
};
