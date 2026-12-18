"""User Repository

Data access layer for user operations.
"""

from typing import Optional
from sqlalchemy.orm import Session
from backend.models.user import User


class UserRepository:
    """Repository for user database operations."""
    
    def __init__(self, db_session: Session):
        """Initialize repository with database session.
        
        Args:
            db_session: SQLAlchemy database session
        """
        self.db = db_session
    
    def find_by_email(self, email: str) -> Optional[User]:
        """Find user by email address.
        
        Args:
            email: Email address to search for
            
        Returns:
            User or None: User instance if found
        """
        return self.db.query(User).filter(
            User.email == email.lower()
        ).first()
    
    def find_by_id(self, user_id: str) -> Optional[User]:
        """Find user by ID.
        
        Args:
            user_id: User UUID
            
        Returns:
            User or None: User instance if found
        """
        return self.db.query(User).filter(User.id == user_id).first()
    
    def update_password(self, user_id: str, password_hash: str) -> bool:
        """Update user password.
        
        Note: To be fully implemented in AUTH-102
        
        Args:
            user_id: User UUID
            password_hash: Hashed password
            
        Returns:
            bool: True if successful, False otherwise
        """
        user = self.find_by_id(user_id)
        if user:
            user.password_hash = password_hash
            self.db.commit()
            return True
        return False
