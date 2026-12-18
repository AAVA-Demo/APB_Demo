const express = require('express');
const authController = require('../controllers/authController');
const rateLimitMiddleware = require('../middleware/rateLimitMiddleware');

const router = express.Router();

// Apply rate limiting to password reset endpoints
const resetRateLimit = rateLimitMiddleware({
  maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '3'),
  windowMinutes: parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES || '15')
});

/**
 * @route   POST /api/auth/forgot-password
 * @desc    Request password reset link
 * @access  Public
 */
router.post('/forgot-password', resetRateLimit, authController.requestPasswordReset);

/**
 * @route   GET /api/auth/validate-reset-token/:token
 * @desc    Validate reset token
 * @access  Public
 */
router.get('/validate-reset-token/:token', authController.validateResetToken);

/**
 * @route   POST /api/auth/reset-password
 * @desc    Reset password using valid token
 * @access  Public
 */
router.post('/reset-password', authController.resetPassword);

/**
 * @route   GET /api/auth/password-policy
 * @desc    Get password policy requirements
 * @access  Public
 */
router.get('/password-policy', authController.getPasswordPolicy);

module.exports = router;