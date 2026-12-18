"""Rate Limit Service

Enforces rate limiting for password reset requests.
"""

from app import db
from app.models.rate_limit_counter import RateLimitCounter
from app.utils.hashing_util import HashingUtil
from flask import current_app
from datetime import datetime

class RateLimitService:
    """Rate limit service
    
    Tracks and enforces rate limits per email address.
    """
    
    def __init__(self):
        """Initialize service"""
        self.hashing_util = HashingUtil()
    
    def is_rate_limited(self, email):
        """Check if email has exceeded rate limit
        
        Args:
            email (str): Email address
        
        Returns:
            bool: True if rate limited, False otherwise
        """
        # Hash email for identifier
        identifier_hash = self.hashing_util.hash_email(email)
        
        # Get rate limit configuration
        max_attempts = current_app.config['PASSWORD_RESET_RATE_LIMIT_MAX']
        
        # Find counter record
        counter = RateLimitCounter.query.filter_by(
            identifier_hash=identifier_hash
        ).first()
        
        if not counter:
            # No counter exists - not rate limited
            return False
        
        # Check if window has expired
        if counter.is_expired():
            # Window expired - not rate limited
            return False
        
        # Check if counter exceeds max attempts
        return counter.counter >= max_attempts
    
    def increment_counter(self, email):
        """Increment rate limit counter
        
        Args:
            email (str): Email address
        """
        # Hash email for identifier
        identifier_hash = self.hashing_util.hash_email(email)
        
        # Get window hours from config
        window_hours = current_app.config['PASSWORD_RESET_RATE_LIMIT_WINDOW_HOURS']
        
        # Find or create counter
        counter = RateLimitCounter.query.filter_by(
            identifier_hash=identifier_hash
        ).first()
        
        if not counter:
            # Create new counter
            counter = RateLimitCounter(
                identifier_hash=identifier_hash,
                window_hours=window_hours
            )
            db.session.add(counter)
        elif counter.is_expired():
            # Reset expired counter
            counter.reset(window_hours=window_hours)
        else:
            # Increment existing counter
            counter.increment()
        
        db.session.commit()
    
    def reset_counter(self, email):
        """Reset rate limit counter
        
        Args:
            email (str): Email address
        """
        identifier_hash = self.hashing_util.hash_email(email)
        
        counter = RateLimitCounter.query.filter_by(
            identifier_hash=identifier_hash
        ).first()
        
        if counter:
            db.session.delete(counter)
            db.session.commit()
    
    def cleanup_expired_counters(self):
        """Delete expired counters
        
        Returns:
            int: Number of counters deleted
        """
        expired_counters = RateLimitCounter.query.filter(
            RateLimitCounter.window_end < datetime.utcnow()
        ).all()
        
        count = len(expired_counters)
        
        for counter in expired_counters:
            db.session.delete(counter)
        
        db.session.commit()
        
        return count