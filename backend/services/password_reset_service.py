"""Password Reset Service

Core business logic for password reset functionality.
"""

import logging
from typing import Optional
from backend.services.token_service import TokenService
from backend.services.rate_limit_service import RateLimitService
from backend.services.audit_log_service import AuditLogService
from backend.repositories.user_repository import UserRepository

logger = logging.getLogger(__name__)


class PasswordResetService:
    """Service for password reset operations."""
    
    def __init__(
        self,
        token_service: TokenService,
        rate_limit_service: RateLimitService,
        audit_log_service: AuditLogService,
        user_repository: UserRepository,
        email_service
    ):
        """Initialize password reset service.
        
        Args:
            token_service: Service for token generation
            rate_limit_service: Service for rate limiting
            audit_log_service: Service for audit logging
            user_repository: Repository for user operations
            email_service: Service for sending emails
        """
        self.token_service = token_service
        self.rate_limit_service = rate_limit_service
        self.audit_log_service = audit_log_service
        self.user_repository = user_repository
        self.email_service = email_service
    
    def initiate_password_reset(self, email: str, base_url: str) -> dict:
        """Initiate password reset process.
        
        Args:
            email: Email address requesting reset
            base_url: Base URL for constructing reset link
            
        Returns:
            dict: Result with success status and message
        """
        try:
            # Check rate limit first
            if not self.rate_limit_service.check_rate_limit(email):
                logger.warning(f'Rate limit exceeded for password reset request')
                self.audit_log_service.log_password_reset_request(
                    email,
                    AuditLogService.OUTCOME_RATE_LIMITED
                )
                # Return generic success message for security (don't reveal rate limiting)
                return self._generic_success_response()
            
            # Increment request count
            self.rate_limit_service.increment_request_count(email)
            
            # Look up user by email (without revealing existence)
            user = self.user_repository.find_by_email(email)
            
            if user:
                # Generate reset token
                token = self.token_service.create_password_reset_token(str(user.id))
                
                # Construct reset link
                reset_link = f"{base_url}/auth/reset-password?token={token}"
                
                # Send reset email
                try:
                    self.email_service.send_password_reset_email(email, reset_link)
                    logger.info(f'Password reset email sent successfully')
                except Exception as email_error:
                    logger.error(f'Failed to send password reset email: {str(email_error)}')
                    # Continue and return success for security (don't reveal email failure)
                
                # Log successful request
                self.audit_log_service.log_password_reset_request(
                    email,
                    AuditLogService.OUTCOME_SUCCESS,
                    {'user_exists': True}
                )
            else:
                # User doesn't exist, but don't reveal this
                logger.info(f'Password reset requested for non-existent email')
                self.audit_log_service.log_password_reset_request(
                    email,
                    AuditLogService.OUTCOME_SUCCESS,
                    {'user_exists': False}
                )
            
            # Always return generic success message
            return self._generic_success_response()
            
        except Exception as e:
            logger.error(f'Error in password reset process: {str(e)}')
            self.audit_log_service.log_password_reset_request(
                email,
                AuditLogService.OUTCOME_ERROR,
                {'error_type': type(e).__name__}
            )
            # Return generic success for security
            return self._generic_success_response()
    
    def _generic_success_response(self) -> dict:
        """Return generic success response.
        
        Returns:
            dict: Generic success message
        """
        return {
            'success': True,
            'message': 'If an account exists for this email, a reset link has been sent.'
        }
    
    def validate_reset_token(self, token: str) -> Optional[str]:
        """Validate a password reset token.
        
        Args:
            token: Token to validate
            
        Returns:
            str or None: User ID if valid, None otherwise
        """
        return self.token_service.validate_token(token)
    
    def complete_password_reset(self, token: str, new_password: str) -> bool:
        """Complete password reset with new password.
        
        Note: This is for future implementation (AUTH-102)
        
        Args:
            token: Reset token
            new_password: New password to set
            
        Returns:
            bool: True if successful, False otherwise
        """
        # Validate token
        user_id = self.token_service.validate_token(token)
        if not user_id:
            return False
        
        # Update password (to be implemented)
        # self.user_repository.update_password(user_id, new_password)
        
        # Invalidate token
        self.token_service.invalidate_token(token)
        
        return True
