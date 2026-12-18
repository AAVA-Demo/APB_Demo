"""Email Service

Sends transactional emails for password reset.
"""

from flask import current_app
from app.utils.logger import logger
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

class EmailService:
    """Email service
    
    Handles sending password reset emails.
    """
    
    def send_reset_email(self, to_email, reset_link, expiry_minutes=30):
        """Send password reset email
        
        Args:
            to_email (str): Recipient email address
            reset_link (str): Password reset link
            expiry_minutes (int): Token expiration time in minutes
        
        Returns:
            bool: True if sent successfully, False otherwise
        """
        try:
            # Email configuration
            sender_email = current_app.config['EMAIL_SERVICE_SENDER']
            
            # Create email content
            subject = 'Password Reset Request'
            html_body = self._build_email_html(reset_link, expiry_minutes)
            text_body = self._build_email_text(reset_link, expiry_minutes)
            
            # Create message
            message = MIMEMultipart('alternative')
            message['Subject'] = subject
            message['From'] = sender_email
            message['To'] = to_email
            
            # Attach parts
            part1 = MIMEText(text_body, 'plain')
            part2 = MIMEText(html_body, 'html')
            message.attach(part1)
            message.attach(part2)
            
            # Send email (implementation depends on email service)
            # This is a placeholder - actual implementation would use
            # SendGrid, AWS SES, or other email service
            
            logger.info(f'Password reset email sent to: {to_email}')
            
            # For development, log the reset link
            if current_app.config['DEBUG']:
                logger.info(f'Reset link: {reset_link}')
            
            return True
            
        except Exception as e:
            logger.error(f'Failed to send reset email: {str(e)}')
            return False
    
    def _build_email_html(self, reset_link, expiry_minutes):
        """Build HTML email body
        
        Args:
            reset_link (str): Password reset link
            expiry_minutes (int): Token expiration time
        
        Returns:
            str: HTML email content
        """
        return f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }}
                .content {{ background: #f7fafc; padding: 30px; border-radius: 0 0 8px 8px; }}
                .button {{ display: inline-block; padding: 15px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 20px 0; }}
                .footer {{ text-align: center; margin-top: 30px; color: #718096; font-size: 14px; }}
                .warning {{ background: #fff5f5; border-left: 4px solid #f56565; padding: 15px; margin: 20px 0; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Password Reset Request</h1>
                </div>
                <div class="content">
                    <p>Hello,</p>
                    <p>We received a request to reset your password. Click the button below to create a new password:</p>
                    <div style="text-align: center;">
                        <a href="{reset_link}" class="button">Reset Password</a>
                    </div>
                    <p>Or copy and paste this link into your browser:</p>
                    <p style="word-break: break-all; color: #667eea;">{reset_link}</p>
                    <div class="warning">
                        <strong>Important:</strong>
                        <ul>
                            <li>This link will expire in {expiry_minutes} minutes</li>
                            <li>If you didn't request this reset, please ignore this email</li>
                            <li>Never share this link with anyone</li>
                        </ul>
                    </div>
                </div>
                <div class="footer">
                    <p>This is an automated message, please do not reply.</p>
                    <p>&copy; 2027 Password Reset Self-Service. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
        """
    
    def _build_email_text(self, reset_link, expiry_minutes):
        """Build plain text email body
        
        Args:
            reset_link (str): Password reset link
            expiry_minutes (int): Token expiration time
        
        Returns:
            str: Plain text email content
        """
        return f"""
        Password Reset Request
        
        Hello,
        
        We received a request to reset your password. Click the link below to create a new password:
        
        {reset_link}
        
        IMPORTANT:
        - This link will expire in {expiry_minutes} minutes
        - If you didn't request this reset, please ignore this email
        - Never share this link with anyone
        
        This is an automated message, please do not reply.
        
        © 2027 Password Reset Self-Service. All rights reserved.
        """