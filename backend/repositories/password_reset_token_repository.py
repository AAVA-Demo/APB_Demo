"""Password Reset Token Repository

Data access layer for password reset token operations.
"""

from datetime import datetime
from sqlalchemy.orm import Session
from backend.models.password_reset_token import PasswordResetToken


class PasswordResetTokenRepository:
    """Repository for password reset token database operations."""
    
    def __init__(self, db_session: Session):
        """Initialize repository with database session.
        
        Args:
            db_session: SQLAlchemy database session
        """
        self.db = db_session
    
    def create(self, token: str, user_id: str, expiry_minutes: int = 30) -> PasswordResetToken:
        """Create a new password reset token.
        
        Args:
            token: Cryptographically secure token string
            user_id: UUID of the user
            expiry_minutes: Token expiration time in minutes
            
        Returns:
            PasswordResetToken: Created token instance
        """
        reset_token = PasswordResetToken(token=token, user_id=user_id, expiry_minutes=expiry_minutes)
        self.db.add(reset_token)
        self.db.commit()
        self.db.refresh(reset_token)
        return reset_token
    
    def find_by_token(self, token: str) -> PasswordResetToken:
        """Find token by token string.
        
        Args:
            token: Token string to search for
            
        Returns:
            PasswordResetToken or None: Token instance if found
        """
        return self.db.query(PasswordResetToken).filter(
            PasswordResetToken.token == token
        ).first()
    
    def mark_as_used(self, token: str) -> bool:
        """Mark a token as used.
        
        Args:
            token: Token string to mark as used
            
        Returns:
            bool: True if token was marked, False if not found
        """
        reset_token = self.find_by_token(token)
        if reset_token:
            reset_token.mark_as_used()
            self.db.commit()
            return True
        return False
    
    def delete_expired(self) -> int:
        """Delete all expired tokens.
        
        Returns:
            int: Number of tokens deleted
        """
        count = self.db.query(PasswordResetToken).filter(
            PasswordResetToken.expires_at < datetime.utcnow()
        ).delete()
        self.db.commit()
        return count
    
    def invalidate_user_tokens(self, user_id: str) -> int:
        """Invalidate all tokens for a specific user.
        
        Args:
            user_id: UUID of the user
            
        Returns:
            int: Number of tokens invalidated
        """
        count = self.db.query(PasswordResetToken).filter(
            PasswordResetToken.user_id == user_id,
            PasswordResetToken.used == False
        ).update({'used': True, 'updated_at': datetime.utcnow()})
        self.db.commit()
        return count
