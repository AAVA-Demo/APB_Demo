"""Application Configuration

Configuration classes for different environments.
"""

import os
from datetime import timedelta

class Config:
    """Base configuration"""
    
    # Flask
    SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')
    
    # Database
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        'DATABASE_URL',
        'postgresql://localhost/password_reset_db'
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_POOL_SIZE = 10
    SQLALCHEMY_MAX_OVERFLOW = 20
    
    # Password Reset Configuration
    PASSWORD_RESET_TOKEN_EXPIRY_MINUTES = int(
        os.environ.get('PASSWORD_RESET_TOKEN_EXPIRY_MINUTES', 30)
    )
    PASSWORD_RESET_RATE_LIMIT_MAX = int(
        os.environ.get('PASSWORD_RESET_RATE_LIMIT_MAX', 5)
    )
    PASSWORD_RESET_RATE_LIMIT_WINDOW_HOURS = int(
        os.environ.get('PASSWORD_RESET_RATE_LIMIT_WINDOW_HOURS', 1)
    )
    
    # Email Configuration
    EMAIL_SERVICE_API_KEY = os.environ.get('EMAIL_SERVICE_API_KEY', '')
    EMAIL_SERVICE_SENDER = os.environ.get('EMAIL_SERVICE_SENDER', 'noreply@example.com')
    EMAIL_RESET_TEMPLATE_ID = os.environ.get('EMAIL_RESET_TEMPLATE_ID', 'password_reset_request')
    
    # Feature Flags
    FEATURE_PASSWORD_RESET_SELF_SERVICE = os.environ.get(
        'FEATURE_PASSWORD_RESET_SELF_SERVICE', 'false'
    ).lower() == 'true'
    
    # Security
    HASH_SALT_ROUNDS = 10
    
    # Logging
    LOG_LEVEL = os.environ.get('LOG_LEVEL', 'INFO')
    AUDIT_LOG_RETENTION_DAYS_EU = int(os.environ.get('AUDIT_LOG_RETENTION_DAYS_EU', 90))
    AUDIT_LOG_RETENTION_DAYS_INDIA = int(os.environ.get('AUDIT_LOG_RETENTION_DAYS_INDIA', 365))

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    TESTING = False

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    TESTING = False

class TestingConfig(Config):
    """Testing configuration"""
    DEBUG = True
    TESTING = True
    SQLALCHEMY_DATABASE_URI = 'postgresql://localhost/password_reset_test_db'