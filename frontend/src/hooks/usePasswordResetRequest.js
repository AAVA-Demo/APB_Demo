import { useState } from 'react';
import passwordResetService from '../services/auth/passwordResetService';

/**
 * Custom Hook: usePasswordResetRequest
 * 
 * Manages state and logic for password reset request submission.
 * Handles API calls, loading states, and error handling.
 * 
 * @returns {Object} Hook state and methods
 * @returns {Function} submitRequest - Function to submit reset request
 * @returns {boolean} loading - Loading state during API call
 * @returns {string|null} error - Error message if request fails
 * @returns {boolean} success - Success state after successful submission
 */
export const usePasswordResetRequest = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  /**
   * Submit password reset request
   * 
   * @param {string} email - Email address for password reset
   * @returns {Promise<void>}
   */
  const submitRequest = async (email) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await passwordResetService.requestReset(email);
      
      if (response.success) {
        setSuccess(true);
      } else {
        setError(response.message || 'Failed to send reset link. Please try again.');
      }
    } catch (err) {
      // Handle different error scenarios
      if (err.response) {
        // Server responded with error status
        const status = err.response.status;
        const data = err.response.data;
        
        if (status === 400) {
          // Validation error
          setError(data.message || 'Invalid email address');
        } else if (status === 404) {
          // Feature disabled
          setError('Password reset is currently unavailable. Please try again later.');
        } else if (status === 429) {
          // Rate limit (but show generic message for security)
          setSuccess(true);
        } else {
          // Generic server error
          setError('An unexpected error occurred. Please try again later.');
        }
      } else if (err.request) {
        // Network error
        setError('Unable to connect to the server. Please check your internet connection.');
      } else {
        // Client-side error
        setError('An error occurred. Please try again.');
      }
      
      console.error('Password reset request failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    submitRequest,
    loading,
    error,
    success
  };
};