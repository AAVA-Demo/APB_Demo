"""Password Reset Validator

Input validation for password reset requests.
"""

import re
from typing import Optional, Tuple


class PasswordResetValidator:
    """Validator for password reset requests."""
    
    # RFC 5322 compliant email regex (simplified)
    EMAIL_REGEX = re.compile(
        r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    )
    
    @classmethod
    def validate_email(cls, email: Optional[str]) -> Tuple[bool, Optional[str]]:
        """Validate email address format.
        
        Args:
            email: Email address to validate
            
        Returns:
            tuple: (is_valid, error_message)
        """
        if not email:
            return False, 'Email is required'
        
        if not isinstance(email, str):
            return False, 'Email must be a string'
        
        email = email.strip()
        
        if len(email) == 0:
            return False, 'Email is required'
        
        if len(email) > 255:
            return False, 'Email is too long'
        
        if not cls.EMAIL_REGEX.match(email):
            return False, 'Please provide a valid email address'
        
        return True, None
    
    @classmethod
    def validate_password_reset_request(cls, data: dict) -> Tuple[bool, Optional[str]]:
        """Validate password reset request data.
        
        Args:
            data: Request data dictionary
            
        Returns:
            tuple: (is_valid, error_message)
        """
        if not data:
            return False, 'Request body is required'
        
        if 'email' not in data:
            return False, 'Email is required'
        
        return cls.validate_email(data['email'])
