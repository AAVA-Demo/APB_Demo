"""Token Generator Utility

Utility for generating cryptographically secure tokens.
"""

import secrets
import string


class TokenGenerator:
    """Utility class for token generation."""
    
    @staticmethod
    def generate_secure_token(length: int = 32, url_safe: bool = True) -> str:
        """Generate a cryptographically secure random token.
        
        Args:
            length: Length of the token (default: 32)
            url_safe: Whether to use URL-safe characters (default: True)
            
        Returns:
            str: Random token
        """
        if url_safe:
            # URL-safe characters: letters, digits, hyphen, underscore
            alphabet = string.ascii_letters + string.digits + '-_'
        else:
            # Alphanumeric only
            alphabet = string.ascii_letters + string.digits
        
        return ''.join(secrets.choice(alphabet) for _ in range(length))
    
    @staticmethod
    def generate_hex_token(length: int = 32) -> str:
        """Generate a hexadecimal token.
        
        Args:
            length: Length of the token in bytes (default: 32)
            
        Returns:
            str: Hexadecimal token
        """
        return secrets.token_hex(length)
    
    @staticmethod
    def generate_urlsafe_token(length: int = 32) -> str:
        """Generate a URL-safe token.
        
        Args:
            length: Length of the token in bytes (default: 32)
            
        Returns:
            str: URL-safe token
        """
        return secrets.token_urlsafe(length)
