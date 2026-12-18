"""User Repository

Data access layer for users.
"""

from app.models.user import User

class UserRepository:
    """User repository
    
    Handles database operations for users.
    """
    
    def find_by_email(self, email):
        """Find user by email address
        
        Args:
            email (str): Email address (case-insensitive)
        
        Returns:
            User: User object or None if not found
        """
        email_normalized = email.lower().strip()
        return User.query.filter_by(email=email_normalized).first()
    
    def find_by_id(self, user_id):
        """Find user by ID
        
        Args:
            user_id (str): User ID
        
        Returns:
            User: User object or None if not found
        """
        return User.query.get(user_id)
    
    def create(self, email, password_hash, first_name=None, last_name=None):
        """Create new user
        
        Args:
            email (str): Email address
            password_hash (str): Hashed password
            first_name (str, optional): First name
            last_name (str, optional): Last name
        
        Returns:
            User: Created user object
        """
        user = User(
            email=email,
            password_hash=password_hash,
            first_name=first_name,
            last_name=last_name
        )
        return user