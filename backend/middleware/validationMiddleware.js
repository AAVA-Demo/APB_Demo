const { validateEmail } = require('../utils/validation');
const logger = require('../utils/logger');

/**
 * Validation Middleware
 * 
 * Validates request inputs before processing.
 * 
 * @module validationMiddleware
 */

/**
 * Validate password reset request
 * 
 * @implements AC-6: Email format validation
 * 
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const validatePasswordResetRequest = (req, res, next) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      error: 'Email address is required',
      code: 'EMAIL_REQUIRED'
    });
  }

  const validationError = validateEmail(email);
  if (validationError) {
    logger.warn('Invalid email format in password reset request', {
      ipAddress: req.ip
    });

    return res.status(400).json({
      error: validationError,
      code: 'INVALID_EMAIL_FORMAT'
    });
  }

  next();
};

module.exports = {
  validatePasswordResetRequest
};