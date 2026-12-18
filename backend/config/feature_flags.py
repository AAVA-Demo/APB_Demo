"""Feature Flags Configuration

Configuration for feature flags.
"""

import os


class FeatureFlags:
    """Feature flags configuration."""
    
    # Password Reset Self-Service Feature
    # Default: OFF in production until Security review complete
    PASSWORD_RESET_SELF_SERVICE = os.getenv(
        'FEATURE_PASSWORD_RESET_SELF_SERVICE',
        'false'
    ).lower() in ('true', '1', 'yes', 'on')
    
    @classmethod
    def is_enabled(cls, flag_name: str) -> bool:
        """Check if a feature flag is enabled.
        
        Args:
            flag_name: Name of the feature flag
            
        Returns:
            bool: True if enabled, False otherwise
        """
        return getattr(cls, flag_name.upper(), False)
    
    @classmethod
    def get_all_flags(cls) -> dict:
        """Get all feature flags and their status.
        
        Returns:
            dict: Dictionary of feature flags
        """
        return {
            'password_reset_self_service': cls.PASSWORD_RESET_SELF_SERVICE
        }
