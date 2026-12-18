import { useState, useEffect } from 'react';
import { getFeatureFlag } from '../config/featureFlags';

/**
 * useFeatureFlag Hook
 * 
 * Custom hook to check feature flag status.
 * 
 * @implements FR-008: Feature flag control
 * 
 * @param {string} flagName - Name of the feature flag
 * @returns {boolean} Feature flag status
 */
export const useFeatureFlag = (flagName) => {
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const checkFlag = async () => {
      try {
        const enabled = await getFeatureFlag(flagName);
        setIsEnabled(enabled);
      } catch (error) {
        console.error(`Error checking feature flag ${flagName}:`, error);
        setIsEnabled(false);
      }
    };

    checkFlag();
  }, [flagName]);

  return isEnabled;
};

export default useFeatureFlag;