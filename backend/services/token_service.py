"""Token Service

Service for generating and managing cryptographically secure tokens.
"""

import secrets
import string
from typing import Optional
from backend.repositories.password_reset_token_repository import PasswordResetTokenRepository


class TokenService:
    """Service for token generation and management."""
    
    TOKEN_LENGTH = 32
    TOKEN_EXPIRY_MINUTES = 30
    
    def __init__(self, token_repository: PasswordResetTokenRepository):
        """Initialize token service.
        
        Args:
            token_repository: Repository for token database operations
        """
        self.token_repository = token_repository
    
    def generate_secure_token(self, length: int = TOKEN_LENGTH) -> str:
        """Generate a cryptographically secure random token.
        
        Args:
            length: Length of the token (default: 32)
            
        Returns:
            str: URL-safe random token
        """
        # Use secrets module for cryptographically strong random generation
        alphabet = string.ascii_letters + string.digits
        return ''.join(secrets.choice(alphabet) for _ in range(length))
    
    def create_password_reset_token(self, user_id: str) -> str:
        """Create a new password reset token for a user.
        
        Args:
            user_id: UUID of the user
            
        Returns:
            str: Generated token string
        """
        # Invalidate any existing tokens for this user
        self.token_repository.invalidate_user_tokens(user_id)
        
        # Generate new token
        token = self.generate_secure_token()
        
        # Store token in database
        self.token_repository.create(
            token=token,
            user_id=user_id,
            expiry_minutes=self.TOKEN_EXPIRY_MINUTES
        )
        
        return token
    
    def validate_token(self, token: str) -> Optional[str]:
        """Validate a password reset token.
        
        Args:
            token: Token string to validate
            
        Returns:
            str or None: User ID if token is valid, None otherwise
        """
        reset_token = self.token_repository.find_by_token(token)
        
        if not reset_token:
            return None
        
        if not reset_token.is_valid():
            return None
        
        return str(reset_token.user_id)
    
    def invalidate_token(self, token: str) -> bool:
        """Mark a token as used/invalid.
        
        Args:
            token: Token string to invalidate
            
        Returns:
            bool: True if token was invalidated, False if not found
        """
        return self.token_repository.mark_as_used(token)
    
    def cleanup_expired_tokens(self) -> int:
        """Remove expired tokens from database.
        
        Returns:
            int: Number of tokens deleted
        """
        return self.token_repository.delete_expired()
