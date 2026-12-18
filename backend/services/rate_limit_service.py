"""Rate Limit Service

Service for enforcing rate limits on password reset requests.
"""

import hashlib
from backend.repositories.rate_limit_repository import RateLimitRepository


class RateLimitService:
    """Service for rate limiting operations."""
    
    MAX_REQUESTS_PER_HOUR = 5
    WINDOW_HOURS = 1
    
    def __init__(self, rate_limit_repository: RateLimitRepository):
        """Initialize rate limit service.
        
        Args:
            rate_limit_repository: Repository for rate limit database operations
        """
        self.rate_limit_repository = rate_limit_repository
    
    def hash_identifier(self, identifier: str) -> str:
        """Hash an identifier (email) for privacy.
        
        Args:
            identifier: Email address or other identifier
            
        Returns:
            str: SHA-256 hash of the identifier
        """
        return hashlib.sha256(identifier.lower().encode()).hexdigest()
    
    def check_rate_limit(self, email: str) -> bool:
        """Check if request is within rate limit.
        
        Args:
            email: Email address to check
            
        Returns:
            bool: True if within limit, False if limit exceeded
        """
        hashed_email = self.hash_identifier(email)
        current_count = self.rate_limit_repository.get_request_count(hashed_email)
        return current_count < self.MAX_REQUESTS_PER_HOUR
    
    def increment_request_count(self, email: str) -> int:
        """Increment request count for an email.
        
        Args:
            email: Email address
            
        Returns:
            int: New request count
        """
        hashed_email = self.hash_identifier(email)
        return self.rate_limit_repository.increment_request_count(
            hashed_email,
            window_hours=self.WINDOW_HOURS
        )
    
    def get_remaining_requests(self, email: str) -> int:
        """Get number of remaining requests for an email.
        
        Args:
            email: Email address
            
        Returns:
            int: Number of remaining requests
        """
        hashed_email = self.hash_identifier(email)
        current_count = self.rate_limit_repository.get_request_count(hashed_email)
        remaining = self.MAX_REQUESTS_PER_HOUR - current_count
        return max(0, remaining)
