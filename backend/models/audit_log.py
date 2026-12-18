"""Audit Log Model

Database model for GDPR-compliant audit logging.
"""

from datetime import datetime
from uuid import uuid4
from sqlalchemy import Column, String, DateTime, JSON
from sqlalchemy.dialects.postgresql import UUID
from backend.database import Base


class AuditLog(Base):
    """Model for audit log entries."""
    
    __tablename__ = 'audit_logs'
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    event_type = Column(String(100), nullable=False, index=True)
    hashed_identifier = Column(String(64), nullable=False)  # Hashed email
    outcome = Column(String(50), nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    metadata = Column(JSON, nullable=True)  # Additional context without PII
    
    def __init__(self, event_type, hashed_identifier, outcome, metadata=None):
        """Initialize audit log entry.
        
        Args:
            event_type: Type of event (e.g., 'password_reset_request')
            hashed_identifier: Hashed email address
            outcome: Result of the operation
            metadata: Additional context (no PII)
        """
        self.event_type = event_type
        self.hashed_identifier = hashed_identifier
        self.outcome = outcome
        self.metadata = metadata or {}
    
    def __repr__(self):
        return f'<AuditLog {self.event_type}: {self.outcome} at {self.timestamp}>'
