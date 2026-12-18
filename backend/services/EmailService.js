const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

/**
 * Email Service
 * 
 * Handles sending transactional emails including password reset.
 * 
 * @module EmailService
 * @implements FR-004: Email Delivery
 * @implements TR-004: Email Deliverability
 */

// Configure email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVICE_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_SERVICE_PORT) || 587,
  secure: process.env.EMAIL_SERVICE_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_SERVICE_USER,
    pass: process.env.EMAIL_SERVICE_PASSWORD
  }
});

const FROM_ADDRESS = process.env.EMAIL_FROM_ADDRESS || 'noreply@example.com';
const FROM_NAME = process.env.EMAIL_FROM_NAME || 'Password Reset Service';

/**
 * Send password reset email
 * 
 * @implements AC-2: Reset email sent for registered account
 * @implements AC-4: Link expires after 30 minutes
 * 
 * @param {Object} params - Email parameters
 * @param {string} params.email - Recipient email
 * @param {string} params.resetLink - Password reset link
 * @param {number} params.expiryMinutes - Token expiry time in minutes
 */
const sendPasswordResetEmail = async ({ email, resetLink, expiryMinutes }) => {
  try {
    const mailOptions = {
      from: `"${FROM_NAME}" <${FROM_ADDRESS}>`,
      to: email,
      subject: 'Reset Your Password',
      html: generatePasswordResetEmailHTML(resetLink, expiryMinutes),
      text: generatePasswordResetEmailText(resetLink, expiryMinutes)
    };

    const info = await transporter.sendMail(mailOptions);

    logger.info('Password reset email sent successfully', {
      messageId: info.messageId,
      recipient: email
    });

    return {
      success: true,
      messageId: info.messageId
    };

  } catch (error) {
    logger.error('Failed to send password reset email', {
      recipient: email,
      error: error.message,
      stack: error.stack
    });

    throw new Error('Failed to send password reset email');
  }
};

/**
 * Generate HTML email template
 * 
 * @param {string} resetLink - Password reset link
 * @param {number} expiryMinutes - Token expiry time
 * @returns {string} HTML email content
 */
const generatePasswordResetEmailHTML = (resetLink, expiryMinutes) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reset Your Password</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #667eea; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f7fafc; padding: 30px; border-radius: 0 0 8px 8px; }
        .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #718096; }
        .warning { background: #feebc8; padding: 15px; border-left: 4px solid #f6ad55; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Reset Your Password</h1>
        </div>
        <div class="content">
          <p>Hello,</p>
          <p>We received a request to reset your password. Click the button below to create a new password:</p>
          <div style="text-align: center;">
            <a href="${resetLink}" class="button">Reset Password</a>
          </div>
          <p>Or copy and paste this link into your browser:</p>
          <p style="word-break: break-all; color: #667eea;">${resetLink}</p>
          <div class="warning">
            <strong>⚠️ Important:</strong> This link will expire in ${expiryMinutes} minutes for security reasons.
          </div>
          <p>If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.</p>
        </div>
        <div class="footer">
          <p>This is an automated message, please do not reply.</p>
          <p>&copy; ${new Date().getFullYear()} Password Reset Service. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

/**
 * Generate plain text email template
 * 
 * @param {string} resetLink - Password reset link
 * @param {number} expiryMinutes - Token expiry time
 * @returns {string} Plain text email content
 */
const generatePasswordResetEmailText = (resetLink, expiryMinutes) => {
  return `
Reset Your Password

Hello,

We received a request to reset your password. Click the link below to create a new password:

${resetLink}

IMPORTANT: This link will expire in ${expiryMinutes} minutes for security reasons.

If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.

---
This is an automated message, please do not reply.
© ${new Date().getFullYear()} Password Reset Service. All rights reserved.
  `.trim();
};

/**
 * Verify email service configuration
 * 
 * @returns {Promise<boolean>}
 */
const verifyEmailService = async () => {
  try {
    await transporter.verify();
    logger.info('Email service configured successfully');
    return true;
  } catch (error) {
    logger.error('Email service configuration failed', {
      error: error.message
    });
    return false;
  }
};

module.exports = {
  sendPasswordResetEmail,
  verifyEmailService
};