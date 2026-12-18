import apiClient from '../../utils/apiClient';
import { API_ENDPOINTS } from '../../constants/apiEndpoints';

/**
 * Password Reset Service
 * 
 * Service layer for password reset API calls.
 * Handles HTTP requests for password reset functionality.
 */
const passwordResetService = {
  /**
   * Request password reset link
   * 
   * Sends email address to backend to initiate password reset flow.
   * Returns generic success message regardless of email existence (security).
   * 
   * @param {string} email - Email address for password reset
   * @returns {Promise<Object>} Response object with success status and message
   * @throws {Error} If request fails
   */
  requestReset: async (email) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.PASSWORD_RESET_REQUEST,
        { email: email.trim().toLowerCase() }
      );
      
      return response.data;
    } catch (error) {
      // Re-throw error to be handled by caller
      throw error;
    }
  },

  /**
   * Verify reset token (for future use)
   * 
   * @param {string} token - Reset token from email link
   * @returns {Promise<Object>} Token validation result
   */
  verifyToken: async (token) => {
    try {
      const response = await apiClient.get(
        `${API_ENDPOINTS.PASSWORD_RESET_VERIFY}?token=${token}`
      );
      
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Reset password with token (for future use)
   * 
   * @param {string} token - Reset token from email link
   * @param {string} newPassword - New password
   * @returns {Promise<Object>} Reset result
   */
  resetPassword: async (token, newPassword) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.PASSWORD_RESET_COMPLETE,
        { token, newPassword }
      );
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default passwordResetService;