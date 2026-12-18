const auditLogRepository = require('../repositories/auditLogRepository');
const logger = require('../utils/logger');

/**
 * Log password reset request
 * @param {string} userId - User ID (null if user not found)
 * @param {string} email - Email address (hashed in production)
 * @param {string} ipAddress - Request IP address
 * @param {string} userAgent - Request user agent
 * @param {boolean} success - Whether request was successful
 * @param {string} reason - Failure reason (if applicable)
 * @returns {Promise<Object>} Created audit log
 */
const logPasswordResetRequest = async (userId, email, ipAddress, userAgent, success, reason = null) => {
  try {
    const logData = {
      userId,
      eventType: 'PASSWORD_RESET_REQUESTED',
      eventData: {
        email: maskEmail(email),
        success,
        reason
      },
      ipAddress,
      userAgent,
      region: process.env.AUDIT_LOG_REGION || 'IN'
    };

    const auditLog = await auditLogRepository.createAuditLog(logData);
    return auditLog;
  } catch (error) {
    logger.error('Error logging password reset request:', error);
    // Don't throw - audit logging should not break the main flow
  }
};

/**
 * Log password reset completion
 * @param {string} userId - User ID
 * @param {string} ipAddress - Request IP address
 * @param {string} userAgent - Request user agent
 * @returns {Promise<Object>} Created audit log
 */
const logPasswordResetComplete = async (userId, ipAddress, userAgent) => {
  try {
    const logData = {
      userId,
      eventType: 'PASSWORD_RESET_COMPLETED',
      eventData: {
        success: true
      },
      ipAddress,
      userAgent,
      region: process.env.AUDIT_LOG_REGION || 'IN'
    };

    const auditLog = await auditLogRepository.createAuditLog(logData);
    return auditLog;
  } catch (error) {
    logger.error('Error logging password reset completion:', error);
  }
};

/**
 * Log password reset failure
 * @param {string} userId - User ID (null if unknown)
 * @param {string} reason - Failure reason
 * @param {string} ipAddress - Request IP address
 * @param {string} userAgent - Request user agent
 * @returns {Promise<Object>} Created audit log
 */
const logPasswordResetFailure = async (userId, reason, ipAddress, userAgent) => {
  try {
    const logData = {
      userId,
      eventType: 'PASSWORD_RESET_FAILED',
      eventData: {
        success: false,
        reason
      },
      ipAddress,
      userAgent,
      region: process.env.AUDIT_LOG_REGION || 'IN'
    };

    const auditLog = await auditLogRepository.createAuditLog(logData);
    return auditLog;
  } catch (error) {
    logger.error('Error logging password reset failure:', error);
  }
};

/**
 * Mask email address for logging (GDPR compliance)
 * @param {string} email - Email address
 * @returns {string} Masked email
 */
const maskEmail = (email) => {
  if (!email) return null;
  
  const [localPart, domain] = email.split('@');
  if (!domain) return email;
  
  const maskedLocal = localPart.length > 2 
    ? localPart[0] + '*'.repeat(localPart.length - 2) + localPart[localPart.length - 1]
    : localPart[0] + '*';
  
  return `${maskedLocal}@${domain}`;
};

module.exports = {
  logPasswordResetRequest,
  logPasswordResetComplete,
  logPasswordResetFailure
};