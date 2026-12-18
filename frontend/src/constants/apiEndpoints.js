/**
 * API Endpoints
 * 
 * Centralized API endpoint constants.
 * Ensures consistent API URLs across the application.
 */

// Base API URL from environment variable
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
const API_VERSION = '/api/v1';

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  // Authentication Endpoints
  LOGIN: `${API_BASE_URL}${API_VERSION}/auth/login`,
  LOGOUT: `${API_BASE_URL}${API_VERSION}/auth/logout`,
  REGISTER: `${API_BASE_URL}${API_VERSION}/auth/register`,
  
  // Password Reset Endpoints
  PASSWORD_RESET_REQUEST: `${API_BASE_URL}${API_VERSION}/auth/password-reset/request`,
  PASSWORD_RESET_VERIFY: `${API_BASE_URL}${API_VERSION}/auth/password-reset/verify`,
  PASSWORD_RESET_COMPLETE: `${API_BASE_URL}${API_VERSION}/auth/password-reset/complete`,
  
  // Feature Flag Endpoints
  FEATURE_FLAGS: `${API_BASE_URL}${API_VERSION}/features`,
  FEATURE_FLAG: (flagName) => `${API_BASE_URL}${API_VERSION}/features/${flagName}`,
  
  // User Endpoints
  USER_PROFILE: `${API_BASE_URL}${API_VERSION}/user/profile`,
  USER_UPDATE: `${API_BASE_URL}${API_VERSION}/user/update`,
};

export default API_ENDPOINTS;