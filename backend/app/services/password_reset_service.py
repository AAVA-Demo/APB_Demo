"""Password Reset Service

Orchestrates password reset request flow.
"""

from app import db
from app.repositories.user_repository import UserRepository
from app.services.reset_token_service import ResetTokenService
from app.services.rate_limit_service import RateLimitService
from app.services.audit_log_service import AuditLogService
from app.services.email_service import EmailService
from app.utils.hashing_util import HashingUtil
from app.utils.logger import logger
from flask import current_app

class PasswordResetService:
    """Password reset service
    
    Orchestrates the complete password reset flow.
    """
    
    def __init__(self):
        """Initialize service"""
        self.user_repository = UserRepository()
        self.token_service = ResetTokenService()
        self.rate_limit_service = RateLimitService()
        self.audit_service = AuditLogService()
        self.email_service = EmailService()
        self.hashing_util = HashingUtil()
    
    def request_reset(self, email, ip_address=None, user_agent=None):
        """Request password reset
        
        Args:
            email (str): Email address
            ip_address (str, optional): IP address of requester
            user_agent (str, optional): User agent of requester
        
        Returns:
            dict: Result with success status and message
        """
        # Normalize email
        email = email.lower().strip()
        email_hash = self.hashing_util.hash_email(email)
        
        # Generic message for security (prevent email enumeration)
        generic_message = (
            'If an account exists for this email address, a reset link has been sent. '
            'Please check your inbox and follow the instructions.'
        )
        
        try:
            # Check rate limit
            if self.rate_limit_service.is_rate_limited(email):
                logger.warning(f'Rate limit exceeded for email hash: {email_hash[:16]}...')
                
                # Log audit event
                self.audit_service.log_reset_request(
                    email_hash=email_hash,
                    outcome='rate_limited',
                    ip_address=ip_address,
                    user_agent=user_agent
                )
                
                # Return generic message (don't expose rate limiting)
                return {
                    'success': True,
                    'message': generic_message
                }
            
            # Increment rate limit counter
            self.rate_limit_service.increment_counter(email)
            
            # Look up user by email
            user = self.user_repository.find_by_email(email)
            
            if user and user.is_active:
                # Generate reset token
                token = self.token_service.generate_token(
                    user_id=user.id,
                    ip_address=ip_address,
                    user_agent=user_agent
                )
                
                # Send reset email
                reset_link = self._build_reset_link(token)
                self.email_service.send_reset_email(
                    to_email=email,
                    reset_link=reset_link,
                    expiry_minutes=current_app.config['PASSWORD_RESET_TOKEN_EXPIRY_MINUTES']
                )
                
                logger.info(f'Password reset email sent for user: {user.id}')
                
                # Log audit event
                self.audit_service.log_reset_request(
                    email_hash=email_hash,
                    outcome='sent',
                    ip_address=ip_address,
                    user_agent=user_agent,
                    metadata={'user_id': user.id}
                )
            else:
                # User not found or inactive - log but return generic message
                logger.info(f'Password reset requested for non-existent/inactive email')
                
                # Log audit event
                self.audit_service.log_reset_request(
                    email_hash=email_hash,
                    outcome='user_not_found',
                    ip_address=ip_address,
                    user_agent=user_agent
                )
            
            # Always return generic success message
            return {
                'success': True,
                'message': generic_message
            }
            
        except Exception as e:
            logger.error(f'Error processing password reset request: {str(e)}')
            
            # Log audit event
            self.audit_service.log_reset_request(
                email_hash=email_hash,
                outcome='error',
                ip_address=ip_address,
                user_agent=user_agent,
                metadata={'error': str(e)}
            )
            
            # Return generic message even on error
            return {
                'success': True,
                'message': generic_message
            }
    
    def verify_token(self, token):
        """Verify reset token
        
        Args:
            token (str): Reset token
        
        Returns:
            dict: Verification result
        """
        return self.token_service.validate_token(token)
    
    def complete_reset(self, token, new_password):
        """Complete password reset
        
        Args:
            token (str): Reset token
            new_password (str): New password
        
        Returns:
            dict: Reset result
        """
        # Verify token
        verification = self.token_service.validate_token(token)
        
        if not verification['is_valid']:
            return {
                'success': False,
                'message': verification['message']
            }
        
        # Get user
        token_record = verification['token']
        user = self.user_repository.find_by_id(token_record.user_id)
        
        if not user:
            return {
                'success': False,
                'message': 'User not found'
            }
        
        # Update password
        password_hash = self.hashing_util.hash_password(new_password)
        user.password_hash = password_hash
        
        # Mark token as used
        self.token_service.mark_token_used(token)
        
        # Commit changes
        db.session.commit()
        
        logger.info(f'Password reset completed for user: {user.id}')
        
        return {
            'success': True,
            'message': 'Password has been successfully reset'
        }
    
    def _build_reset_link(self, token):
        """Build password reset link
        
        Args:
            token (str): Reset token
        
        Returns:
            str: Complete reset link URL
        """
        frontend_url = current_app.config.get('FRONTEND_URL', 'http://localhost:3000')
        return f"{frontend_url}/auth/reset-password?token={token}"