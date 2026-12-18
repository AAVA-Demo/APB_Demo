"""Feature Flag Middleware

Middleware for checking feature flag status.
"""

from functools import wraps
from flask import jsonify
import os
import logging

logger = logging.getLogger(__name__)


class FeatureFlagMiddleware:
    """Middleware for feature flag checking."""
    
    @staticmethod
    def get_feature_flag(flag_name: str) -> bool:
        """Get feature flag value from environment.
        
        Args:
            flag_name: Name of the feature flag
            
        Returns:
            bool: Feature flag value (default: False)
        """
        env_var = f'FEATURE_{flag_name.upper()}'
        value = os.getenv(env_var, 'false').lower()
        return value in ('true', '1', 'yes', 'on')
    
    @staticmethod
    def require_feature_flag(flag_name: str):
        """Decorator to require a feature flag to be enabled.
        
        Args:
            flag_name: Name of the feature flag
            
        Returns:
            function: Decorated function
        """
        def decorator(f):
            @wraps(f)
            def decorated_function(*args, **kwargs):
                if not FeatureFlagMiddleware.get_feature_flag(flag_name):
                    logger.warning(f'Feature flag {flag_name} is disabled')
                    return jsonify({
                        'error': {
                            'code': 'FEATURE_DISABLED',
                            'message': 'This feature is not available'
                        }
                    }), 404
                return f(*args, **kwargs)
            return decorated_function
        return decorator
