"""Password Reset Token Model

Database model for storing password reset tokens with expiration and usage tracking.
"""

from datetime import datetime, timedelta
from uuid import uuid4
from sqlalchemy import Column, String, DateTime, Boolean, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from backend.database import Base


class PasswordResetToken(Base):
    """Model for password reset tokens."""
    
    __tablename__ = 'password_reset_tokens'
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    token = Column(String(64), unique=True, nullable=False, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey('users.id'), nullable=False)
    expires_at = Column(DateTime, nullable=False)
    used = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    
    # Relationship
    user = relationship('User', back_populates='reset_tokens')
    
    def __init__(self, token, user_id, expiry_minutes=30):
        """Initialize password reset token.
        
        Args:
            token: Cryptographically secure token string
            user_id: UUID of the user
            expiry_minutes: Token expiration time in minutes (default: 30)
        """
        self.token = token
        self.user_id = user_id
        self.expires_at = datetime.utcnow() + timedelta(minutes=expiry_minutes)
    
    def is_valid(self):
        """Check if token is valid (not used and not expired).
        
        Returns:
            bool: True if token is valid, False otherwise
        """
        return not self.used and datetime.utcnow() < self.expires_at
    
    def mark_as_used(self):
        """Mark token as used."""
        self.used = True
        self.updated_at = datetime.utcnow()
    
    def __repr__(self):
        return f'<PasswordResetToken {self.id} for user {self.user_id}>'
