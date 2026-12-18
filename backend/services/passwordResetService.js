const bcrypt = require('bcrypt');
const { generateSecureToken, generateExpiryTime } = require('../utils/tokenGenerator');
const { validatePassword } = require('../utils/passwordValidator');
const userRepository = require('../repositories/userRepository');
const resetTokenRepository = require('../repositories/resetTokenRepository');
const emailService = require('./emailService');
const auditLogService = require('./auditLogService');
const logger = require('../utils/logger');

const RESET_TOKEN_EXPIRY_MINUTES = parseInt(process.env.RESET_TOKEN_EXPIRY_MINUTES || '30');
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || '10');

/**
 * Request password reset - generate token and send email
 * @param {string} email - User email
 * @param {Object} requestContext - Request context (IP, user agent)
 * @returns {Promise<Object>} Result object
 */
const requestPasswordReset = async (email, requestContext) => {
  try {
    // Find user by email
    const user = await userRepository.findByEmail(email);

    // Always return generic success message (prevent email enumeration)
    const genericMessage = 'If an account exists with this email, a password reset link has been sent';

    if (!user) {
      // Log failed attempt (no user found)
      await auditLogService.logPasswordResetRequest(
        null,
        email,
        requestContext.ipAddress,
        requestContext.userAgent,
        false,
        'User not found'
      );
      return { success: true, message: genericMessage };
    }

    // Generate secure reset token
    const token = generateSecureToken(32);
    const expiresAt = generateExpiryTime(RESET_TOKEN_EXPIRY_MINUTES);

    // Store token in database
    await resetTokenRepository.createToken(user.id, token, expiresAt);

    // Generate reset link
    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`;

    // Send reset email
    await emailService.sendPasswordResetEmail(user.email, resetLink, RESET_TOKEN_EXPIRY_MINUTES);

    // Log successful request
    await auditLogService.logPasswordResetRequest(
      user.id,
      user.email,
      requestContext.ipAddress,
      requestContext.userAgent,
      true
    );

    logger.info(`Password reset requested for user ${user.id}`);

    return { success: true, message: genericMessage };
  } catch (error) {
    logger.error('Error in requestPasswordReset:', error);
    throw error;
  }
};

/**
 * Validate reset token
 * @param {string} token - Reset token
 * @returns {Promise<Object>} Validation result
 */
const validateResetToken = async (token) => {
  try {
    const resetToken = await resetTokenRepository.findByToken(token);

    if (!resetToken) {
      return { valid: false, reason: 'Token not found' };
    }

    if (resetToken.used) {
      return { valid: false, reason: 'Token already used' };
    }

    if (new Date() > new Date(resetToken.expiresAt)) {
      return { valid: false, reason: 'Token expired' };
    }

    return { valid: true, userId: resetToken.userId };
  } catch (error) {
    logger.error('Error in validateResetToken:', error);
    throw error;
  }
};

/**
 * Reset password using valid token
 * @param {string} token - Reset token
 * @param {string} newPassword - New password
 * @param {Object} requestContext - Request context
 * @returns {Promise<Object>} Result object
 */
const resetPassword = async (token, newPassword, requestContext) => {
  try {
    // Validate token
    const tokenValidation = await validateResetToken(token);
    if (!tokenValidation.valid) {
      await auditLogService.logPasswordResetFailure(
        null,
        tokenValidation.reason,
        requestContext.ipAddress,
        requestContext.userAgent
      );
      return { 
        success: false, 
        message: 'Invalid or expired reset token' 
      };
    }

    // Validate new password
    const passwordValidation = validatePassword(newPassword);
    if (!passwordValidation.success) {
      return {
        success: false,
        message: 'Password does not meet policy requirements',
        errors: passwordValidation.errors
      };
    }

    // Get user
    const user = await userRepository.findById(tokenValidation.userId);
    if (!user) {
      return { success: false, message: 'User not found' };
    }

    // Hash new password
    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);

    // Update password
    await userRepository.updatePassword(user.id, passwordHash);

    // Mark token as used
    const resetToken = await resetTokenRepository.findByToken(token);
    await resetTokenRepository.markAsUsed(resetToken.id);

    // Send confirmation email
    await emailService.sendPasswordChangedNotification(user.email);

    // Log successful reset
    await auditLogService.logPasswordResetComplete(
      user.id,
      requestContext.ipAddress,
      requestContext.userAgent
    );

    logger.info(`Password reset completed for user ${user.id}`);

    return { 
      success: true, 
      message: 'Password successfully reset' 
    };
  } catch (error) {
    logger.error('Error in resetPassword:', error);
    throw error;
  }
};

module.exports = {
  requestPasswordReset,
  validateResetToken,
  resetPassword
};