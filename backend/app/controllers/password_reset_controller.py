"""Password Reset Controller

Handles HTTP requests for password reset functionality.
"""

from flask import request, jsonify
from app.services.password_reset_service import PasswordResetService
from app.validators.password_reset_request_validator import PasswordResetRequestValidator
from app.middleware.feature_flag_middleware import require_feature_flag
from app.utils.logger import logger
import traceback

class PasswordResetController:
    """Password reset controller
    
    Handles HTTP requests for password reset operations.
    """
    
    def __init__(self):
        """Initialize controller"""
        self.service = PasswordResetService()
        self.validator = PasswordResetRequestValidator()
    
    @require_feature_flag('password_reset_self_service')
    def request_reset(self):
        """Handle password reset request
        
        POST /api/v1/auth/password-reset/request
        
        Returns:
            Response: JSON response with success status and message
        """
        try:
            # Get request data
            data = request.get_json()
            
            # Validate request
            validation_result = self.validator.validate(data)
            if not validation_result['is_valid']:
                return jsonify({
                    'success': False,
                    'message': 'Validation failed',
                    'errors': validation_result['errors']
                }), 400
            
            # Get client information
            email = data.get('email')
            ip_address = request.remote_addr
            user_agent = request.headers.get('User-Agent', '')
            
            # Process reset request
            result = self.service.request_reset(
                email=email,
                ip_address=ip_address,
                user_agent=user_agent
            )
            
            # Return generic success message (security)
            return jsonify({
                'success': True,
                'message': result['message']
            }), 200
            
        except Exception as e:
            logger.error(f'Password reset request failed: {str(e)}')
            logger.error(traceback.format_exc())
            
            return jsonify({
                'success': False,
                'message': 'An unexpected error occurred. Please try again later.'
            }), 500
    
    def verify_token(self):
        """Verify reset token
        
        GET /api/v1/auth/password-reset/verify?token=<token>
        
        Returns:
            Response: JSON response with token validity
        """
        try:
            token = request.args.get('token')
            
            if not token:
                return jsonify({
                    'success': False,
                    'message': 'Token is required'
                }), 400
            
            result = self.service.verify_token(token)
            
            if result['is_valid']:
                return jsonify({
                    'success': True,
                    'message': 'Token is valid'
                }), 200
            else:
                return jsonify({
                    'success': False,
                    'message': result['message']
                }), 400
                
        except Exception as e:
            logger.error(f'Token verification failed: {str(e)}')
            
            return jsonify({
                'success': False,
                'message': 'An unexpected error occurred'
            }), 500
    
    def complete_reset(self):
        """Complete password reset
        
        POST /api/v1/auth/password-reset/complete
        
        Returns:
            Response: JSON response with reset status
        """
        try:
            data = request.get_json()
            token = data.get('token')
            new_password = data.get('newPassword')
            
            if not token or not new_password:
                return jsonify({
                    'success': False,
                    'message': 'Token and new password are required'
                }), 400
            
            result = self.service.complete_reset(token, new_password)
            
            if result['success']:
                return jsonify({
                    'success': True,
                    'message': 'Password has been successfully reset'
                }), 200
            else:
                return jsonify({
                    'success': False,
                    'message': result['message']
                }), 400
                
        except Exception as e:
            logger.error(f'Password reset completion failed: {str(e)}')
            
            return jsonify({
                'success': False,
                'message': 'An unexpected error occurred'
            }), 500