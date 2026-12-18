/**
 * Feature Flag Configuration
 * 
 * Manages feature flag checks for conditional feature availability.
 * 
 * @module featureFlags
 * @implements FR-008: Feature flag control
 */

const FEATURE_FLAGS = {
  password_reset_self_service: process.env.REACT_APP_FEATURE_FLAG_PASSWORD_RESET === 'true'
};

/**
 * Get feature flag status
 * 
 * @param {string} flagName - Name of the feature flag
 * @returns {Promise<boolean>} Feature flag status
 */
export const getFeatureFlag = async (flagName) => {
  // In a real implementation, this might call an API or feature flag service
  // For now, we'll use environment variables
  return FEATURE_FLAGS[flagName] || false;
};

/**
 * Check if password reset feature is enabled
 * 
 * @returns {boolean}
 */
export const isPasswordResetEnabled = () => {
  return FEATURE_FLAGS.password_reset_self_service;
};

export default {
  getFeatureFlag,
  isPasswordResetEnabled
};