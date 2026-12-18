"""Audit Log Model

Database model for audit logs.
"""

from app import db
from datetime import datetime
import uuid
import json

class AuditLog(db.Model):
    """Audit log model
    
    Stores GDPR-compliant audit logs for password reset events.
    """
    
    __tablename__ = 'audit_logs'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    event_type = db.Column(db.String(100), nullable=False, index=True)
    email_hash = db.Column(db.String(256), nullable=False, index=True)
    timestamp = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, index=True)
    outcome = db.Column(db.String(50), nullable=False)
    ip_address = db.Column(db.String(45), nullable=True)
    user_agent = db.Column(db.Text, nullable=True)
    metadata = db.Column(db.JSON, nullable=True)
    
    def __init__(self, event_type, email_hash, outcome, ip_address=None, user_agent=None, metadata=None):
        """Initialize audit log entry
        
        Args:
            event_type (str): Type of event (e.g., 'password_reset_requested')
            email_hash (str): Hashed email address (SHA-256)
            outcome (str): Event outcome (e.g., 'sent', 'rate_limited', 'validation_failed')
            ip_address (str, optional): IP address of requester
            user_agent (str, optional): User agent of requester
            metadata (dict, optional): Additional metadata
        """
        self.id = str(uuid.uuid4())
        self.event_type = event_type
        self.email_hash = email_hash
        self.outcome = outcome
        self.ip_address = ip_address
        self.user_agent = user_agent
        self.metadata = metadata or {}
    
    def to_dict(self):
        """Convert to dictionary
        
        Returns:
            dict: Audit log data
        """
        return {
            'id': self.id,
            'event_type': self.event_type,
            'email_hash': self.email_hash,
            'timestamp': self.timestamp.isoformat(),
            'outcome': self.outcome,
            'ip_address': self.ip_address,
            'metadata': self.metadata
        }