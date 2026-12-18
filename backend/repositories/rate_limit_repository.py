"""Rate Limit Repository

Data access layer for rate limiting operations.
"""

from datetime import datetime
from sqlalchemy.orm import Session
from backend.models.rate_limit import RateLimit


class RateLimitRepository:
    """Repository for rate limit database operations."""
    
    def __init__(self, db_session: Session):
        """Initialize repository with database session.
        
        Args:
            db_session: SQLAlchemy database session
        """
        self.db = db_session
    
    def get_or_create(self, identifier: str, window_hours: int = 1) -> RateLimit:
        """Get existing rate limit entry or create new one.
        
        Args:
            identifier: Hashed identifier (email)
            window_hours: Time window in hours
            
        Returns:
            RateLimit: Rate limit instance
        """
        # Clean up expired entries first
        self._cleanup_expired()
        
        # Try to find existing non-expired entry
        rate_limit = self.db.query(RateLimit).filter(
            RateLimit.identifier == identifier,
            RateLimit.expires_at > datetime.utcnow()
        ).first()
        
        if rate_limit:
            return rate_limit
        
        # Create new entry
        rate_limit = RateLimit(identifier=identifier, window_hours=window_hours)
        self.db.add(rate_limit)
        self.db.commit()
        self.db.refresh(rate_limit)
        return rate_limit
    
    def get_request_count(self, identifier: str) -> int:
        """Get current request count for identifier.
        
        Args:
            identifier: Hashed identifier (email)
            
        Returns:
            int: Current request count
        """
        rate_limit = self.db.query(RateLimit).filter(
            RateLimit.identifier == identifier,
            RateLimit.expires_at > datetime.utcnow()
        ).first()
        
        return rate_limit.request_count if rate_limit else 0
    
    def increment_request_count(self, identifier: str, window_hours: int = 1) -> int:
        """Increment request count for identifier.
        
        Args:
            identifier: Hashed identifier (email)
            window_hours: Time window in hours
            
        Returns:
            int: New request count
        """
        rate_limit = self.get_or_create(identifier, window_hours)
        rate_limit.increment()
        self.db.commit()
        return rate_limit.request_count
    
    def _cleanup_expired(self) -> int:
        """Delete expired rate limit entries.
        
        Returns:
            int: Number of entries deleted
        """
        count = self.db.query(RateLimit).filter(
            RateLimit.expires_at < datetime.utcnow()
        ).delete()
        self.db.commit()
        return count
