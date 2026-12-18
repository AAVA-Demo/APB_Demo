const { User, PasswordResetToken } = require('../models');
const tokenGenerator = require('../utils/tokenGenerator');
const passwordHasher = require('../utils/passwordHasher');
const validationService = require('./validationService');
const logger = require('../utils/logger');

class PasswordResetService {
  /**
   * Generate password reset token
   */
  async generateResetToken(email) {
    try {
      // Find user by email
      const user = await User.findOne({ where: { email: email.toLowerCase() } });

      if (!user) {
        // Don't reveal if user exists (security)
        logger.warn('Password reset requested for non-existent email', { email });
        return { success: false };
      }

      // Generate secure token
      const token = tokenGenerator.generateSecureToken();
      const expiresAt = new Date(Date.now() + parseInt(process.env.PASSWORD_RESET_TOKEN_EXPIRY || 30) * 60 * 1000);

      // Invalidate any existing tokens for this user
      await PasswordResetToken.update(
        { used: true },
        { where: { userId: user.id, used: false } }
      );

      // Create new reset token
      await PasswordResetToken.create({
        userId: user.id,
        token: await passwordHasher.hashToken(token),
        expiresAt,
        used: false
      });

      logger.info('Password reset token generated', { userId: user.id, email });

      return {
        success: true,
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName
        },
        expiresAt
      };
    } catch (error) {
      logger.error('Error generating reset token', { error: error.message, email });
      throw error;
    }
  }

  /**
   * Validate reset token
   */
  async validateToken(token) {
    try {
      // Find all unused tokens and check against hashed versions
      const tokens = await PasswordResetToken.findAll({
        where: {
          used: false,
          expiresAt: { [require('sequelize').Op.gt]: new Date() }
        },
        include: [{ model: User, attributes: ['id', 'email'] }]
      });

      for (const tokenRecord of tokens) {
        const isValid = await passwordHasher.compareToken(token, tokenRecord.token);
        if (isValid) {
          return {
            valid: true,
            expired: false,
            message: 'Token is valid'
          };
        }
      }

      // Check if token exists but is expired
      const expiredTokens = await PasswordResetToken.findAll({
        where: {
          used: false,
          expiresAt: { [require('sequelize').Op.lte]: new Date() }
        }
      });

      for (const tokenRecord of expiredTokens) {
        const isMatch = await passwordHasher.compareToken(token, tokenRecord.token);
        if (isMatch) {
          return {
            valid: false,
            expired: true,
            message: 'Token has expired. Please request a new password reset.'
          };
        }
      }

      return {
        valid: false,
        expired: false,
        message: 'Invalid token'
      };
    } catch (error) {
      logger.error('Error validating token', { error: error.message });
      throw error;
    }
  }

  /**
   * Reset password using token
   */
  async resetPassword(token, newPassword) {
    try {
      // Validate password policy
      const passwordValidation = validationService.validatePassword(newPassword);
      if (!passwordValidation.valid) {
        const error = new Error(passwordValidation.errors.join(', '));
        error.name = 'ValidationError';
        error.statusCode = 400;
        throw error;
      }

      // Find valid token
      const tokens = await PasswordResetToken.findAll({
        where: {
          used: false,
          expiresAt: { [require('sequelize').Op.gt]: new Date() }
        },
        include: [{ model: User }]
      });

      let tokenRecord = null;
      for (const record of tokens) {
        const isValid = await passwordHasher.compareToken(token, record.token);
        if (isValid) {
          tokenRecord = record;
          break;
        }
      }

      if (!tokenRecord) {
        const error = new Error('Invalid or expired token');
        error.name = 'ValidationError';
        error.statusCode = 400;
        throw error;
      }

      const user = tokenRecord.User;

      // Check if new password is same as old password
      const isSamePassword = await passwordHasher.comparePassword(newPassword, user.passwordHash);
      if (isSamePassword) {
        const error = new Error('New password cannot be the same as your current password');
        error.name = 'ValidationError';
        error.statusCode = 400;
        throw error;
      }

      // Hash new password
      const hashedPassword = await passwordHasher.hashPassword(newPassword);

      // Update user password
      await user.update({ passwordHash: hashedPassword });

      // Mark token as used
      await tokenRecord.update({ used: true, usedAt: new Date() });

      logger.info('Password reset successful', { userId: user.id, email: user.email });

      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName
        }
      };
    } catch (error) {
      logger.error('Error resetting password', { error: error.message });
      throw error;
    }
  }

  /**
   * Invalidate token
   */
  async invalidateToken(token) {
    try {
      const tokens = await PasswordResetToken.findAll({
        where: { used: false }
      });

      for (const tokenRecord of tokens) {
        const isValid = await passwordHasher.compareToken(token, tokenRecord.token);
        if (isValid) {
          await tokenRecord.update({ used: true, usedAt: new Date() });
          logger.info('Token invalidated', { tokenId: tokenRecord.id });
          return true;
        }
      }

      return false;
    } catch (error) {
      logger.error('Error invalidating token', { error: error.message });
      throw error;
    }
  }

  /**
   * Clean up expired tokens (scheduled job)
   */
  async cleanupExpiredTokens() {
    try {
      const result = await PasswordResetToken.destroy({
        where: {
          expiresAt: { [require('sequelize').Op.lt]: new Date() }
        }
      });

      logger.info(`Cleaned up ${result} expired tokens`);
      return result;
    } catch (error) {
      logger.error('Error cleaning up expired tokens', { error: error.message });
      throw error;
    }
  }
}

module.exports = new PasswordResetService();