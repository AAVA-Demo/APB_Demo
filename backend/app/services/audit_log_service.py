"""Audit Log Service

Creates and manages GDPR-compliant audit logs.
"""

from app import db
from app.models.audit_log import AuditLog
from datetime import datetime, timedelta

class AuditLogService:
    """Audit log service
    
    Handles creation and management of audit log entries.
    """
    
    def log_reset_request(self, email_hash, outcome, ip_address=None, user_agent=None, metadata=None):
        """Log password reset request event
        
        Args:
            email_hash (str): Hashed email address
            outcome (str): Event outcome (sent, rate_limited, user_not_found, error)
            ip_address (str, optional): IP address
            user_agent (str, optional): User agent
            metadata (dict, optional): Additional metadata
        """
        log_entry = AuditLog(
            event_type='password_reset_requested',
            email_hash=email_hash,
            outcome=outcome,
            ip_address=ip_address,
            user_agent=user_agent,
            metadata=metadata
        )
        
        db.session.add(log_entry)
        db.session.commit()
    
    def log_password_changed(self, user_id, ip_address=None, user_agent=None):
        """Log password changed event
        
        Args:
            user_id (str): User ID
            ip_address (str, optional): IP address
            user_agent (str, optional): User agent
        """
        log_entry = AuditLog(
            event_type='password_changed',
            email_hash=user_id,  # Use user_id instead of email_hash
            outcome='success',
            ip_address=ip_address,
            user_agent=user_agent
        )
        
        db.session.add(log_entry)
        db.session.commit()
    
    def find_by_email_hash(self, email_hash, limit=100):
        """Find audit logs by email hash
        
        Args:
            email_hash (str): Hashed email address
            limit (int): Maximum number of records to return
        
        Returns:
            list: List of audit log entries
        """
        logs = AuditLog.query.filter_by(
            email_hash=email_hash
        ).order_by(
            AuditLog.timestamp.desc()
        ).limit(limit).all()
        
        return [log.to_dict() for log in logs]
    
    def cleanup_old_logs(self, retention_days=90):
        """Delete logs older than retention period
        
        Args:
            retention_days (int): Number of days to retain logs
        
        Returns:
            int: Number of logs deleted
        """
        cutoff_date = datetime.utcnow() - timedelta(days=retention_days)
        
        old_logs = AuditLog.query.filter(
            AuditLog.timestamp < cutoff_date
        ).all()
        
        count = len(old_logs)
        
        for log in old_logs:
            db.session.delete(log)
        
        db.session.commit()
        
        return count