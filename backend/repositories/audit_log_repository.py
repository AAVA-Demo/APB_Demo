"""Audit Log Repository

Data access layer for audit log operations.
"""

from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from backend.models.audit_log import AuditLog


class AuditLogRepository:
    """Repository for audit log database operations."""
    
    def __init__(self, db_session: Session):
        """Initialize repository with database session.
        
        Args:
            db_session: SQLAlchemy database session
        """
        self.db = db_session
    
    def create(self, event_type: str, hashed_identifier: str, outcome: str, metadata: dict = None) -> AuditLog:
        """Create a new audit log entry.
        
        Args:
            event_type: Type of event (e.g., 'password_reset_request')
            hashed_identifier: Hashed email address
            outcome: Result of the operation
            metadata: Additional context (no PII)
            
        Returns:
            AuditLog: Created audit log instance
        """
        audit_log = AuditLog(
            event_type=event_type,
            hashed_identifier=hashed_identifier,
            outcome=outcome,
            metadata=metadata
        )
        self.db.add(audit_log)
        self.db.commit()
        self.db.refresh(audit_log)
        return audit_log
    
    def find_by_identifier(self, hashed_identifier: str, limit: int = 100) -> list:
        """Find audit logs by hashed identifier.
        
        Args:
            hashed_identifier: Hashed email address
            limit: Maximum number of records to return
            
        Returns:
            list: List of audit log entries
        """
        return self.db.query(AuditLog).filter(
            AuditLog.hashed_identifier == hashed_identifier
        ).order_by(AuditLog.timestamp.desc()).limit(limit).all()
    
    def find_by_event_type(self, event_type: str, days: int = 7, limit: int = 1000) -> list:
        """Find audit logs by event type within time range.
        
        Args:
            event_type: Type of event to filter
            days: Number of days to look back
            limit: Maximum number of records to return
            
        Returns:
            list: List of audit log entries
        """
        since = datetime.utcnow() - timedelta(days=days)
        return self.db.query(AuditLog).filter(
            AuditLog.event_type == event_type,
            AuditLog.timestamp >= since
        ).order_by(AuditLog.timestamp.desc()).limit(limit).all()
    
    def cleanup_old_logs(self, retention_days: int = 90) -> int:
        """Delete audit logs older than retention period.
        
        Args:
            retention_days: Number of days to retain logs
            
        Returns:
            int: Number of logs deleted
        """
        cutoff_date = datetime.utcnow() - timedelta(days=retention_days)
        count = self.db.query(AuditLog).filter(
            AuditLog.timestamp < cutoff_date
        ).delete()
        self.db.commit()
        return count
