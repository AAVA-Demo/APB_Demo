"""Rate Limit Model

Database model for tracking rate limits per identifier.
"""

from datetime import datetime, timedelta
from uuid import uuid4
from sqlalchemy import Column, String, Integer, DateTime
from sqlalchemy.dialects.postgresql import UUID
from backend.database import Base


class RateLimit(Base):
    """Model for rate limiting tracking."""
    
    __tablename__ = 'rate_limits'
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    identifier = Column(String(64), nullable=False, index=True)  # Hashed email
    request_count = Column(Integer, default=0, nullable=False)
    window_start = Column(DateTime, nullable=False)
    expires_at = Column(DateTime, nullable=False)
    
    def __init__(self, identifier, window_hours=1):
        """Initialize rate limit entry.
        
        Args:
            identifier: Hashed identifier (email)
            window_hours: Time window in hours (default: 1)
        """
        self.identifier = identifier
        self.request_count = 1
        self.window_start = datetime.utcnow()
        self.expires_at = datetime.utcnow() + timedelta(hours=window_hours)
    
    def increment(self):
        """Increment request count."""
        self.request_count += 1
    
    def is_expired(self):
        """Check if rate limit window has expired.
        
        Returns:
            bool: True if expired, False otherwise
        """
        return datetime.utcnow() >= self.expires_at
    
    def __repr__(self):
        return f'<RateLimit {self.identifier}: {self.request_count} requests>'
