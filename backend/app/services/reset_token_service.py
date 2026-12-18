"""Reset Token Service

Generates and manages password reset tokens.
"""

from app import db
from app.models.password_reset_token import PasswordResetToken
from app.utils.token_generator import TokenGenerator
from app.utils.hashing_util import HashingUtil
from flask import current_app
from datetime import datetime

class ResetTokenService:
    """Reset token service
    
    Handles token generation, validation, and lifecycle management.
    """
    
    def __init__(self):
        """Initialize service"""
        self.token_generator = TokenGenerator()
        self.hashing_util = HashingUtil()
    
    def generate_token(self, user_id, ip_address=None, user_agent=None):
        """Generate password reset token
        
        Args:
            user_id (str): User ID
            ip_address (str, optional): IP address
            user_agent (str, optional): User agent
        
        Returns:
            str: Plain text token (to be sent in email)
        """
        # Generate cryptographically secure token
        token = self.token_generator.generate_secure_token()
        
        # Hash token for storage
        token_hash = self.hashing_util.hash_token(token)
        
        # Get expiry time from config
        expiry_minutes = current_app.config['PASSWORD_RESET_TOKEN_EXPIRY_MINUTES']
        
        # Create token record
        token_record = PasswordResetToken(
            token_hash=token_hash,
            user_id=user_id,
            expiry_minutes=expiry_minutes,
            ip_address=ip_address,
            user_agent=user_agent
        )
        
        # Save to database
        db.session.add(token_record)
        db.session.commit()
        
        # Return plain text token (only time it's available)
        return token
    
    def validate_token(self, token):
        """Validate reset token
        
        Args:
            token (str): Plain text token
        
        Returns:
            dict: Validation result with is_valid, message, and token record
        """
        # Hash token for lookup
        token_hash = self.hashing_util.hash_token(token)
        
        # Find token record
        token_record = PasswordResetToken.query.filter_by(
            token_hash=token_hash
        ).first()
        
        if not token_record:
            return {
                'is_valid': False,
                'message': 'Invalid or expired reset link',
                'token': None
            }
        
        # Check if already used
        if token_record.is_used:
            return {
                'is_valid': False,
                'message': 'This reset link has already been used',
                'token': None
            }
        
        # Check if expired
        if token_record.is_expired():
            return {
                'is_valid': False,
                'message': 'This reset link has expired. Please request a new one.',
                'token': None
            }
        
        return {
            'is_valid': True,
            'message': 'Token is valid',
            'token': token_record
        }
    
    def mark_token_used(self, token):
        """Mark token as used
        
        Args:
            token (str): Plain text token
        """
        token_hash = self.hashing_util.hash_token(token)
        
        token_record = PasswordResetToken.query.filter_by(
            token_hash=token_hash
        ).first()
        
        if token_record:
            token_record.mark_as_used()
            db.session.commit()
    
    def cleanup_expired_tokens(self):
        """Delete expired tokens
        
        Returns:
            int: Number of tokens deleted
        """
        expired_tokens = PasswordResetToken.query.filter(
            PasswordResetToken.expires_at < datetime.utcnow()
        ).all()
        
        count = len(expired_tokens)
        
        for token in expired_tokens:
            db.session.delete(token)
        
        db.session.commit()
        
        return count