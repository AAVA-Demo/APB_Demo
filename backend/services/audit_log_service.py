"""Audit Log Service

Service for GDPR-compliant audit logging of password reset events.
"""

import hashlib
from typing import Optional
from backend.repositories.audit_log_repository import AuditLogRepository


class AuditLogService:
    """Service for audit logging operations."""
    
    EVENT_PASSWORD_RESET_REQUEST = 'password_reset_request'
    
    OUTCOME_SUCCESS = 'success'
    OUTCOME_RATE_LIMITED = 'rate_limited'
    OUTCOME_INVALID_EMAIL = 'invalid_email'
    OUTCOME_FEATURE_DISABLED = 'feature_disabled'
    OUTCOME_ERROR = 'error'
    
    def __init__(self, audit_log_repository: AuditLogRepository):
        """Initialize audit log service.
        
        Args:
            audit_log_repository: Repository for audit log database operations
        """
        self.audit_log_repository = audit_log_repository
    
    def hash_email(self, email: str) -> str:
        """Hash email address for privacy-compliant logging.
        
        Args:
            email: Email address to hash
            
        Returns:
            str: SHA-256 hash of the email
        """
        return hashlib.sha256(email.lower().encode()).hexdigest()
    
    def log_password_reset_request(self, email: str, outcome: str, metadata: Optional[dict] = None) -> None:
        """Log a password reset request event.
        
        Args:
            email: Email address (will be hashed)
            outcome: Result of the operation
            metadata: Additional context (no PII)
        """
        hashed_email = self.hash_email(email)
        
        # Ensure metadata doesn't contain PII
        safe_metadata = metadata or {}
        if 'email' in safe_metadata:
            del safe_metadata['email']
        if 'token' in safe_metadata:
            del safe_metadata['token']
        
        self.audit_log_repository.create(
            event_type=self.EVENT_PASSWORD_RESET_REQUEST,
            hashed_identifier=hashed_email,
            outcome=outcome,
            metadata=safe_metadata
        )
    
    def get_user_activity(self, email: str, limit: int = 100) -> list:
        """Get audit log entries for a user.
        
        Args:
            email: Email address
            limit: Maximum number of records
            
        Returns:
            list: List of audit log entries
        """
        hashed_email = self.hash_email(email)
        return self.audit_log_repository.find_by_identifier(hashed_email, limit)
    
    def cleanup_old_logs(self, retention_days: int = 90) -> int:
        """Delete audit logs older than retention period.
        
        Args:
            retention_days: Number of days to retain logs
            
        Returns:
            int: Number of logs deleted
        """
        return self.audit_log_repository.cleanup_old_logs(retention_days)
