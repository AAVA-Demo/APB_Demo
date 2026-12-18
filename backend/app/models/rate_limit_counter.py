"""Rate Limit Counter Model

Database model for rate limiting.
"""

from app import db
from datetime import datetime, timedelta
import uuid

class RateLimitCounter(db.Model):
    """Rate limit counter model
    
    Tracks request attempts per email address for rate limiting.
    """
    
    __tablename__ = 'rate_limit_counters'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    identifier_hash = db.Column(db.String(256), unique=True, nullable=False, index=True)
    counter = db.Column(db.Integer, default=0, nullable=False)
    window_start = db.Column(db.DateTime, nullable=False)
    window_end = db.Column(db.DateTime, nullable=False)
    
    def __init__(self, identifier_hash, window_hours=1):
        """Initialize rate limit counter
        
        Args:
            identifier_hash (str): Hashed identifier (email)
            window_hours (int): Time window in hours
        """
        self.id = str(uuid.uuid4())
        self.identifier_hash = identifier_hash
        self.counter = 1
        self.window_start = datetime.utcnow()
        self.window_end = datetime.utcnow() + timedelta(hours=window_hours)
    
    def increment(self):
        """Increment counter"""
        self.counter += 1
    
    def is_expired(self):
        """Check if time window has expired
        
        Returns:
            bool: True if expired, False otherwise
        """
        return datetime.utcnow() > self.window_end
    
    def reset(self, window_hours=1):
        """Reset counter with new time window
        
        Args:
            window_hours (int): Time window in hours
        """
        self.counter = 1
        self.window_start = datetime.utcnow()
        self.window_end = datetime.utcnow() + timedelta(hours=window_hours)