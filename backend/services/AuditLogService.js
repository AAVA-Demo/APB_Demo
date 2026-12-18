const AuditLogRepository = require('../repositories/AuditLogRepository');
const logger = require('../utils/logger');

/**
 * Audit Log Service
 * 
 * Records security events for compliance and monitoring.
 * 
 * @module AuditLogService
 * @implements FR-007: Audit Logging
 * @implements TR-002: Compliance
 * @implements AC-7: Audit logging without PII
 */

/**
 * Log password reset request
 * 
 * @param {Object} params - Log parameters
 * @param {string} params.emailHash - Hashed email (no plain text)
 * @param {string} params.outcome - Request outcome
 * @param {string} params.ipAddress - Request IP address
 * @param {string} params.userAgent - Request user agent
 * @param {string} params.requestId - Request ID
 * @param {string} [params.errorMessage] - Error message if applicable
 */
const logPasswordResetRequest = async ({
  emailHash,
  outcome,
  ipAddress,
  userAgent,
  requestId,
  errorMessage = null
}) => {
  try {
    await AuditLogRepository.create({
      eventType: 'password_reset_request',
      emailHash, // Hashed, not plain text (TR-002)
      outcome,
      ipAddress,
      userAgent,
      requestId,
      errorMessage,
      timestamp: new Date()
    });

    logger.info('Audit log entry created', {
      eventType: 'password_reset_request',
      outcome,
      requestId
    });

  } catch (error) {
    // Log error but don't throw - audit logging failure shouldn't break the flow
    logger.error('Failed to create audit log entry', {
      requestId,
      error: error.message,
      stack: error.stack
    });
  }
};

/**
 * Log password reset completion
 * 
 * @param {Object} params - Log parameters
 */
const logPasswordResetCompletion = async ({
  emailHash,
  outcome,
  ipAddress,
  userAgent,
  requestId
}) => {
  try {
    await AuditLogRepository.create({
      eventType: 'password_reset_completion',
      emailHash,
      outcome,
      ipAddress,
      userAgent,
      requestId,
      timestamp: new Date()
    });

    logger.info('Audit log entry created', {
      eventType: 'password_reset_completion',
      outcome,
      requestId
    });

  } catch (error) {
    logger.error('Failed to create audit log entry', {
      requestId,
      error: error.message
    });
  }
};

module.exports = {
  logPasswordResetRequest,
  logPasswordResetCompletion
};