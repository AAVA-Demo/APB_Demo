const express = require('express');
const router = express.Router();
const PasswordResetController = require('../controllers/PasswordResetController');
const featureFlagMiddleware = require('../middleware/featureFlagMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');

/**
 * Authentication Routes
 * 
 * Defines API routes for authentication operations.
 * 
 * @module authRoutes
 */

/**
 * @route POST /api/v1/auth/password-reset/request
 * @desc Request password reset link
 * @access Public
 * @implements FR-002, FR-005, FR-008
 */
router.post(
  '/password-reset/request',
  featureFlagMiddleware.checkPasswordResetFeature,
  validationMiddleware.validatePasswordResetRequest,
  PasswordResetController.requestPasswordReset
);

module.exports = router;