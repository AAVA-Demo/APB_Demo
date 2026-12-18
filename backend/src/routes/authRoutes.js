const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { passwordResetLimiter, authLimiter } = require('../middleware/rateLimitMiddleware');
const {
  validatePasswordResetRequest,
  validateResetPassword,
  validateTokenParam
} = require('../middleware/validationMiddleware');

/**
 * @route   POST /api/auth/request-reset
 * @desc    Request password reset link
 * @access  Public
 */
router.post(
  '/request-reset',
  passwordResetLimiter,
  validatePasswordResetRequest,
  authController.requestPasswordReset
);

/**
 * @route   GET /api/auth/validate-token/:token
 * @desc    Validate password reset token
 * @access  Public
 */
router.get(
  '/validate-token/:token',
  validateTokenParam,
  authController.validateResetToken
);

/**
 * @route   POST /api/auth/reset-password
 * @desc    Reset password using token
 * @access  Public
 */
router.post(
  '/reset-password',
  authLimiter,
  validateResetPassword,
  authController.resetPassword
);

module.exports = router;