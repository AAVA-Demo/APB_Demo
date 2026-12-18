"""Hashing Utility

Provides hashing functions for emails, tokens, and passwords.
"""

import hashlib
import bcrypt

class HashingUtil:
    """Hashing utility
    
    Provides methods for hashing sensitive data.
    """
    
    @staticmethod
    def hash_email(email):
        """Hash email address using SHA-256
        
        Args:
            email (str): Email address
        
        Returns:
            str: Hashed email (hex encoded)
        """
        email_normalized = email.lower().strip()
        return hashlib.sha256(email_normalized.encode()).hexdigest()
    
    @staticmethod
    def hash_token(token):
        """Hash token using SHA-256
        
        Args:
            token (str): Token
        
        Returns:
            str: Hashed token (hex encoded)
        """
        return hashlib.sha256(token.encode()).hexdigest()
    
    @staticmethod
    def hash_password(password):
        """Hash password using bcrypt
        
        Args:
            password (str): Plain text password
        
        Returns:
            str: Hashed password
        """
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(password.encode(), salt).decode()
    
    @staticmethod
    def verify_password(password, password_hash):
        """Verify password against hash
        
        Args:
            password (str): Plain text password
            password_hash (str): Hashed password
        
        Returns:
            bool: True if password matches, False otherwise
        """
        return bcrypt.checkpw(password.encode(), password_hash.encode())