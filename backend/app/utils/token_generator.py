"""Token Generator Utility

Generates cryptographically secure tokens.
"""

import secrets
import string

class TokenGenerator:
    """Token generator utility
    
    Generates secure random tokens for password reset.
    """
    
    @staticmethod
    def generate_secure_token(length=32):
        """Generate cryptographically secure token
        
        Uses secrets module for cryptographically strong random generation.
        
        Args:
            length (int): Token length in bytes (default: 32)
        
        Returns:
            str: Secure random token (hex encoded)
        """
        return secrets.token_hex(length)
    
    @staticmethod
    def generate_alphanumeric_token(length=32):
        """Generate alphanumeric token
        
        Args:
            length (int): Token length in characters
        
        Returns:
            str: Alphanumeric token
        """
        alphabet = string.ascii_letters + string.digits
        return ''.join(secrets.choice(alphabet) for _ in range(length))
    
    @staticmethod
    def generate_url_safe_token(length=32):
        """Generate URL-safe token
        
        Args:
            length (int): Token length in bytes
        
        Returns:
            str: URL-safe token
        """
        return secrets.token_urlsafe(length)