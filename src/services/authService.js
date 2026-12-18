import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

/**
 * Authentication Service
 * 
 * Handles API calls for authentication operations including password reset.
 * 
 * @module authService
 */

/**
 * Request a password reset link
 * 
 * @implements FR-002: Reset Request Form submission
 * @implements FR-005: Generic confirmation message
 * 
 * @param {string} email - User's email address
 * @returns {Promise<Object>} API response
 * @throws {Error} API error
 */
export const requestPasswordReset = async (email) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/api/v1/auth/password-reset/request`,
      { email },
      {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000 // 10 second timeout
      }
    );
    
    return response.data;
  } catch (error) {
    // Re-throw with enhanced error information
    if (error.response) {
      throw error;
    } else if (error.request) {
      throw new Error('Network error. Please check your connection.');
    } else {
      throw new Error('An unexpected error occurred.');
    }
  }
};

/**
 * Login user (placeholder for existing functionality)
 * 
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<Object>}
 */
export const login = async (email, password) => {
  // Existing login implementation would go here
  throw new Error('Login not implemented');
};

export default {
  requestPasswordReset,
  login
};