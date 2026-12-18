"""Password Reset Controller

HTTP request handler for password reset endpoints.
"""

import logging
from flask import Blueprint, request, jsonify
from backend.validators.password_reset_validator import PasswordResetValidator
from backend.middleware.feature_flag_middleware import FeatureFlagMiddleware
from backend.services.password_reset_service import PasswordResetService
from backend.services.audit_log_service import AuditLogService

logger = logging.getLogger(__name__)

password_reset_bp = Blueprint('password_reset', __name__, url_prefix='/api/v1/auth/password-reset')


class PasswordResetController:
    """Controller for password reset operations."""
    
    def __init__(self, password_reset_service: PasswordResetService, audit_log_service: AuditLogService):
        """Initialize controller with services.
        
        Args:
            password_reset_service: Service for password reset operations
            audit_log_service: Service for audit logging
        """
        self.password_reset_service = password_reset_service
        self.audit_log_service = audit_log_service
    
    @staticmethod
    @password_reset_bp.route('/request', methods=['POST'])
    @FeatureFlagMiddleware.require_feature_flag('password_reset_self_service')
    def request_password_reset():
        """Handle password reset request.
        
        Returns:
            Response: JSON response with success message or error
        """
        try:
            # Get request data
            data = request.get_json()
            
            # Validate request
            is_valid, error_message = PasswordResetValidator.validate_password_reset_request(data)
            if not is_valid:
                logger.warning(f'Invalid password reset request: {error_message}')
                return jsonify({
                    'error': {
                        'code': 'INVALID_EMAIL',
                        'message': error_message
                    }
                }), 400
            
            email = data['email'].strip().lower()
            
            # Get base URL for reset link
            base_url = request.host_url.rstrip('/')
            
            # Get controller instance from app context
            from flask import current_app
            controller = current_app.password_reset_controller
            
            # Initiate password reset
            result = controller.password_reset_service.initiate_password_reset(email, base_url)
            
            return jsonify(result), 200
            
        except Exception as e:
            logger.error(f'Error processing password reset request: {str(e)}')
            # Return generic success message for security
            return jsonify({
                'success': True,
                'message': 'If an account exists for this email, a reset link has been sent.'
            }), 200


def create_password_reset_routes(password_reset_service: PasswordResetService, audit_log_service: AuditLogService):
    """Create password reset routes with dependency injection.
    
    Args:
        password_reset_service: Service for password reset operations
        audit_log_service: Service for audit logging
        
    Returns:
        Blueprint: Flask blueprint with routes
    """
    controller = PasswordResetController(password_reset_service, audit_log_service)
    return password_reset_bp, controller
