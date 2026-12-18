"""Password Reset Token Model

Database model for password reset tokens.
"""

from app import db
from datetime import datetime, timedelta
import uuid

class PasswordResetToken(db.Model):
    """Password reset token model
    
    Stores reset tokens with expiration and usage tracking.
    """
    
    __tablename__ = 'password_reset_tokens'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=True)
    token_hash = db.Column(db.String(256), unique=True, nullable=False, index=True)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    expires_at = db.Column(db.DateTime, nullable=False, index=True)
    used_at = db.Column(db.DateTime, nullable=True)
    is_used = db.Column(db.Boolean, default=False, nullable=False)
    ip_address = db.Column(db.String(45), nullable=True)
    user_agent = db.Column(db.Text, nullable=True)
    
    # Relationship
    user = db.relationship('User', backref='reset_tokens')
    
    def __init__(self, token_hash, user_id=None, expiry_minutes=30, ip_address=None, user_agent=None):
        """Initialize password reset token
        
        Args:
            token_hash (str): Hashed token value
            user_id (str, optional): User ID associated with token
            expiry_minutes (int): Token expiration time in minutes
            ip_address (str, optional): IP address of requester
            user_agent (str, optional): User agent of requester
        """
        self.id = str(uuid.uuid4())
        self.token_hash = token_hash
        self.user_id = user_id
        self.expires_at = datetime.utcnow() + timedelta(minutes=expiry_minutes)
        self.ip_address = ip_address
        self.user_agent = user_agent
    
    def is_expired(self):
        """Check if token is expired
        
        Returns:
            bool: True if expired, False otherwise
        """
        return datetime.utcnow() > self.expires_at
    
    def mark_as_used(self):
        """Mark token as used"""
        self.is_used = True
        self.used_at = datetime.utcnow()
    
    def to_dict(self):
        """Convert to dictionary
        
        Returns:
            dict: Token data (excluding sensitive information)
        """
        return {
            'id': self.id,
            'created_at': self.created_at.isoformat(),
            'expires_at': self.expires_at.isoformat(),
            'is_used': self.is_used,
            'is_expired': self.is_expired()
        }