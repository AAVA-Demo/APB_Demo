const passwordResetService = require('../services/passwordResetService');
const logger = require('../utils/logger');
const Joi = require('joi');

/**
 * Request password reset
 * POST /api/auth/forgot-password
 */
const requestPasswordReset = async (req, res, next) => {
  try {
    // Validate request body
    const schema = Joi.object({
      email: Joi.string().email().required()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address',
        errors: error.details.map(d => d.message)
      });
    }

    // Extract request context
    const requestContext = {
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    };

    // Process password reset request
    const result = await passwordResetService.requestPasswordReset(
      value.email,
      requestContext
    );

    res.status(200).json(result);
  } catch (error) {
    logger.error('Error in requestPasswordReset controller:', error);
    next(error);
  }
};

/**
 * Validate reset token
 * GET /api/auth/validate-reset-token/:token
 */
const validateResetToken = async (req, res, next) => {
  try {
    const { token } = req.params;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Token is required'
      });
    }

    const result = await passwordResetService.validateResetToken(token);

    if (!result.valid) {
      return res.status(400).json({
        success: false,
        valid: false,
        message: 'Invalid or expired token'
      });
    }

    res.status(200).json({
      success: true,
      valid: true,
      message: 'Token is valid'
    });
  } catch (error) {
    logger.error('Error in validateResetToken controller:', error);
    next(error);
  }
};

/**
 * Reset password
 * POST /api/auth/reset-password
 */
const resetPassword = async (req, res, next) => {
  try {
    // Validate request body
    const schema = Joi.object({
      token: Joi.string().required(),
      password: Joi.string().min(8).required()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request data',
        errors: error.details.map(d => d.message)
      });
    }

    // Extract request context
    const requestContext = {
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    };

    // Process password reset
    const result = await passwordResetService.resetPassword(
      value.token,
      value.password,
      requestContext
    );

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    logger.error('Error in resetPassword controller:', error);
    next(error);
  }
};

/**
 * Get password policy
 * GET /api/auth/password-policy
 */
const getPasswordPolicy = (req, res) => {
  const { getPasswordPolicy } = require('../utils/passwordValidator');
  const policy = getPasswordPolicy();
  
  res.status(200).json({
    success: true,
    policy
  });
};

module.exports = {
  requestPasswordReset,
  validateResetToken,
  resetPassword,
  getPasswordPolicy
};