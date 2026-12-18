"""Password Reset Request Validator

Validates password reset request payloads.
"""

import re

class PasswordResetRequestValidator:
    """Password reset request validator
    
    Validates email format and required fields.
    """
    
    # Email validation regex (RFC 5322 compliant)
    EMAIL_REGEX = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')
    MAX_EMAIL_LENGTH = 254
    
    def validate(self, data):
        """Validate password reset request
        
        Args:
            data (dict): Request data
        
        Returns:
            dict: Validation result with is_valid and errors
        """
        errors = []
        
        # Check if data is provided
        if not data:
            errors.append({
                'field': 'body',
                'message': 'Request body is required'
            })
            return {'is_valid': False, 'errors': errors}
        
        # Check email field
        email = data.get('email')
        
        if not email:
            errors.append({
                'field': 'email',
                'message': 'Email address is required'
            })
        else:
            # Trim email
            email = email.strip()
            
            # Check email format
            if not self.EMAIL_REGEX.match(email):
                errors.append({
                    'field': 'email',
                    'message': 'Invalid email format'
                })
            
            # Check email length
            if len(email) > self.MAX_EMAIL_LENGTH:
                errors.append({
                    'field': 'email',
                    'message': f'Email address must be {self.MAX_EMAIL_LENGTH} characters or less'
                })
        
        return {
            'is_valid': len(errors) == 0,
            'errors': errors
        }
    
    @staticmethod
    def is_valid_email(email):
        """Check if email is valid
        
        Args:
            email (str): Email address
        
        Returns:
            bool: True if valid, False otherwise
        """
        if not email:
            return False
        
        email = email.strip()
        return bool(PasswordResetRequestValidator.EMAIL_REGEX.match(email))