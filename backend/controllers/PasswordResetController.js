const PasswordResetService = require('../services/PasswordResetService');
const { validateEmail } = require('../utils/validation');
const logger = require('../utils/logger');

/**
 * Password Reset Controller
 * 
 * Handles HTTP requests for password reset operations.
 * 
 * @module PasswordResetController
 * @implements FR-002: Reset Request Form
 * @implements FR-005: Generic Confirmation Message
 */

/**
 * Request password reset link
 * 
 * @implements AC-1, AC-2, AC-3, AC-5, AC-6
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
const requestPasswordReset = async (req, res, next) => {
  const requestId = req.id || Date.now().toString();
  const ipAddress = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('user-agent') || 'unknown';

  try {
    const { email } = req.body;

    // Validate email format
    const validationError = validateEmail(email);
    if (validationError) {
      logger.warn('Password reset request with invalid email format', {
        requestId,
        ipAddress,
        error: validationError
      });

      return res.status(400).json({
        error: 'Invalid email format',
        code: 'INVALID_EMAIL_FORMAT'
      });
    }

    // Process password reset request
    await PasswordResetService.requestPasswordReset({
      email,
      ipAddress,
      userAgent,
      requestId
    });

    // FR-005: Return generic response (no email enumeration)
    // This response is the same whether the email exists or not
    logger.info('Password reset request processed', {
      requestId,
      ipAddress
    });

    return res.status(200).json({
      message: 'If an account exists for this email address, a password reset link has been sent. Please check your inbox and spam folder.'
    });

  } catch (error) {
    // Handle specific errors
    if (error.code === 'RATE_LIMIT_EXCEEDED') {
      logger.warn('Password reset rate limit exceeded', {
        requestId,
        ipAddress
      });

      return res.status(429).json({
        error: 'Too many password reset requests. Please try again later.',
        code: 'RATE_LIMIT_EXCEEDED'
      });
    }

    // Log error and pass to error handler
    logger.error('Password reset request failed', {
      requestId,
      ipAddress,
      error: error.message,
      stack: error.stack
    });

    next(error);
  }
};

module.exports = {
  requestPasswordReset
};