"""User Model

Database model for users.
"""

from app import db
from datetime import datetime
import uuid

class User(db.Model):
    """User model
    
    Stores user account information.
    """
    
    __tablename__ = 'users'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    email = db.Column(db.String(254), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(256), nullable=False)
    first_name = db.Column(db.String(100), nullable=True)
    last_name = db.Column(db.String(100), nullable=True)
    is_active = db.Column(db.Boolean, default=True, nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def __init__(self, email, password_hash, first_name=None, last_name=None):
        """Initialize user
        
        Args:
            email (str): User email address
            password_hash (str): Hashed password
            first_name (str, optional): First name
            last_name (str, optional): Last name
        """
        self.id = str(uuid.uuid4())
        self.email = email.lower().strip()
        self.password_hash = password_hash
        self.first_name = first_name
        self.last_name = last_name
    
    def to_dict(self):
        """Convert to dictionary
        
        Returns:
            dict: User data (excluding sensitive information)
        """
        return {
            'id': self.id,
            'email': self.email,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat()
        }