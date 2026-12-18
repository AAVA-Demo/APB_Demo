/**
 * Password Reset Service
 * 
 * API client for password reset operations.
 */

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

/**
 * Request a password reset link
 * 
 * @param {string} email - Email address
 * @returns {Promise<Object>} Response with success message
 * @throws {Error} API error with status and message
 */
export const requestPasswordReset = async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/password-reset/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      const error = new Error(data.error?.message || 'Failed to request password reset');
      error.status = response.status;
      error.code = data.error?.code;
      throw error;
    }

    return data;
  } catch (error) {
    // Network or parsing errors
    if (!error.status) {
      error.status = 500;
      error.message = 'Network error. Please check your connection and try again.';
    }
    throw error;
  }
};

/**
 * Validate a password reset token
 * 
 * Note: To be implemented in AUTH-102
 * 
 * @param {string} token - Reset token
 * @returns {Promise<Object>} Token validation result
 */
export const validateResetToken = async (token) => {
  // To be implemented
  console.log('Validate token:', token);
  return { valid: false };
};

/**
 * Complete password reset with new password
 * 
 * Note: To be implemented in AUTH-102
 * 
 * @param {string} token - Reset token
 * @param {string} newPassword - New password
 * @returns {Promise<Object>} Reset completion result
 */
export const completePasswordReset = async (token, newPassword) => {
  // To be implemented
  console.log('Complete reset:', { token, newPassword });
  return { success: false };
};
