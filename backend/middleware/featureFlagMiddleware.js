const logger = require('../utils/logger');

/**
 * Feature Flag Middleware
 * 
 * Checks feature flag status before processing requests.
 * 
 * @module featureFlagMiddleware
 * @implements FR-008: Feature flag control
 */

const FEATURE_FLAGS = {
  password_reset_self_service: process.env.FEATURE_FLAG_PASSWORD_RESET === 'true'
};

/**
 * Check if password reset feature is enabled
 * 
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const checkPasswordResetFeature = (req, res, next) => {
  if (!FEATURE_FLAGS.password_reset_self_service) {
    logger.warn('Password reset feature accessed while disabled', {
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    return res.status(404).json({
      error: 'Not found',
      code: 'FEATURE_NOT_AVAILABLE'
    });
  }

  next();
};

module.exports = {
  checkPasswordResetFeature
};