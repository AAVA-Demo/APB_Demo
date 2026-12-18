"""Feature Flag Middleware

Middleware to check feature flags before processing requests.
"""

from functools import wraps
from flask import jsonify, current_app

def require_feature_flag(flag_name):
    """Decorator to require feature flag
    
    Args:
        flag_name (str): Feature flag name
    
    Returns:
        function: Decorated function
    """
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # Check if feature flag is enabled
            is_enabled = current_app.config.get(
                f'FEATURE_{flag_name.upper()}',
                False
            )
            
            if not is_enabled:
                return jsonify({
                    'success': False,
                    'message': 'Feature not available'
                }), 404
            
            return f(*args, **kwargs)
        
        return decorated_function
    return decorator