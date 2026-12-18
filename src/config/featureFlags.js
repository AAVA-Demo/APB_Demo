/**
 * Feature Flags Configuration
 * 
 * Centralized feature flag management.
 */

const featureFlags = {
  // Password Reset Self-Service Feature
  // Default: OFF in production until Security review complete
  password_reset_self_service: process.env.REACT_APP_FEATURE_PASSWORD_RESET_SELF_SERVICE === 'true',
};

export const getFeatureFlag = (flagName) => {
  return featureFlags[flagName] || false;
};

export const getAllFeatureFlags = () => {
  return { ...featureFlags };
};

export default featureFlags;
