/**
 * Feature Flag Hook
 * 
 * Custom hook for accessing feature flags.
 */

import { getFeatureFlag } from '../config/featureFlags';

export const useFeatureFlag = (flagName) => {
  return getFeatureFlag(flagName);
};
