const crypto = require('crypto');
const UserRepository = require('../repositories/UserRepository');
const PasswordResetTokenRepository = require('../repositories/PasswordResetTokenRepository');
const RateLimitService = require('./RateLimitService');
const EmailService = require('./EmailService');
const AuditLogService = require('./AuditLogService');
const logger = require('../utils/logger');

/**
 * Password Reset Service
 * 
 * Business logic for password reset operations.
 * 
 * @module PasswordResetService
 * @implements FR-003: Reset Link Generation
 * @implements FR-004: Email Delivery
 * @implements FR-006: Rate Limiting
 * @implements FR-007: Audit Logging
 */

const TOKEN_EXPIRY_MINUTES = parseInt(process.env.PASSWORD_RESET_TOKEN_EXPIRY_MINUTES) || 30;
const RESET_LINK_BASE_URL = process.env.PASSWORD_RESET_LINK_BASE_URL || 'http://localhost:3000/reset-password';

/**
 * Request password reset
 * 
 * @implements AC-2, AC-3, AC-4, AC-5, AC-7
 * 
 * @param {Object} params - Request parameters
 * @param {string} params.email - User email
 * @param {string} params.ipAddress - Request IP address
 * @param {string} params.userAgent - Request user agent
 * @param {string} params.requestId - Request ID for tracking
 */
const requestPasswordReset = async ({ email, ipAddress, userAgent, requestId }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const emailHash = hashEmail(normalizedEmail);

  try {
    // FR-006: Check rate limit (5 requests per hour per email)
    const isRateLimited = await RateLimitService.checkRateLimit(emailHash);
    
    if (isRateLimited) {
      // Log rate limit event
      await AuditLogService.logPasswordResetRequest({
        emailHash,
        outcome: 'rate_limited',
        ipAddress,
        userAgent,
        requestId
      });

      const error = new Error('Rate limit exceeded');
      error.code = 'RATE_LIMIT_EXCEEDED';
      throw error;
    }

    // Increment rate limit counter
    await RateLimitService.incrementRateLimit(emailHash);

    // Check if user exists (without revealing in response)
    const user = await UserRepository.findByEmail(normalizedEmail);

    if (user) {
      // FR-003: Generate secure reset token
      const token = generateSecureToken();
      const tokenHash = hashToken(token);
      const expiresAt = new Date(Date.now() + TOKEN_EXPIRY_MINUTES * 60 * 1000);

      // Store token in database
      await PasswordResetTokenRepository.create({
        userId: user.id,
        tokenHash,
        expiresAt,
        ipAddress,
        userAgent
      });

      // FR-004: Send password reset email
      const resetLink = `${RESET_LINK_BASE_URL}?token=${token}`;
      
      await EmailService.sendPasswordResetEmail({
        email: normalizedEmail,
        resetLink,
        expiryMinutes: TOKEN_EXPIRY_MINUTES
      });

      // FR-007: Log successful request
      await AuditLogService.logPasswordResetRequest({
        emailHash,
        outcome: 'sent',
        ipAddress,
        userAgent,
        requestId
      });

      logger.info('Password reset email sent', {
        requestId,
        emailHash,
        expiresAt
      });
    } else {
      // FR-007: Log request for non-existent email (no indication in response)
      await AuditLogService.logPasswordResetRequest({
        emailHash,
        outcome: 'email_not_found',
        ipAddress,
        userAgent,
        requestId
      });

      logger.info('Password reset requested for non-existent email', {
        requestId,
        emailHash
      });
    }

    // FR-005: Return success regardless of whether email exists
    return {
      success: true
    };

  } catch (error) {
    // Log error
    await AuditLogService.logPasswordResetRequest({
      emailHash,
      outcome: 'error',
      ipAddress,
      userAgent,
      requestId,
      errorMessage: error.message
    });

    throw error;
  }
};

/**
 * Generate cryptographically secure token
 * 
 * @implements TR-001: Security - Secure token generation
 * 
 * @returns {string} Secure random token (hex encoded)
 */
const generateSecureToken = () => {
  // Generate 256-bit (32 bytes) random token
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Hash token for storage
 * 
 * @implements TR-001: Security - Token hashing
 * 
 * @param {string} token - Plain text token
 * @returns {string} SHA-256 hash of token
 */
const hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

/**
 * Hash email for audit logging
 * 
 * @implements TR-002: Compliance - No PII in logs
 * @implements AC-7: Audit logging without PII
 * 
 * @param {string} email - Email address
 * @returns {string} SHA-256 hash of email
 */
const hashEmail = (email) => {
  return crypto.createHash('sha256').update(email.toLowerCase()).digest('hex');
};

module.exports = {
  requestPasswordReset,
  generateSecureToken,
  hashToken,
  hashEmail
};