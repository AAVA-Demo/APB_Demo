import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const authService = {
  /**
   * Request password reset
   * @param {string} email - User email
   * @returns {Promise<Object>} API response
   */
  requestPasswordReset: async (email) => {
    const response = await axios.post(`${API_BASE_URL}/auth/forgot-password`, { email });
    return response.data;
  },

  /**
   * Validate reset token
   * @param {string} token - Reset token
   * @returns {Promise<Object>} Validation result
   */
  validateResetToken: async (token) => {
    const response = await axios.get(`${API_BASE_URL}/auth/validate-reset-token/${token}`);
    return response.data;
  },

  /**
   * Reset password
   * @param {string} token - Reset token
   * @param {string} password - New password
   * @returns {Promise<Object>} API response
   */
  resetPassword: async (token, password) => {
    const response = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
      token,
      password
    });
    return response.data;
  },

  /**
   * Get password policy
   * @returns {Promise<Object>} Password policy
   */
  getPasswordPolicy: async () => {
    const response = await axios.get(`${API_BASE_URL}/auth/password-policy`);
    return response.data;
  }
};

export default authService;