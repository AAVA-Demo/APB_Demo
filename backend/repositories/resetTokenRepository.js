const ResetToken = require('../models/ResetToken');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

/**
 * Create a new reset token
 * @param {string} userId - User ID
 * @param {string} token - Reset token
 * @param {Date} expiresAt - Expiry timestamp
 * @returns {Promise<Object>} Created token record
 */
const createToken = async (userId, token, expiresAt) => {
  try {
    const resetToken = await ResetToken.create({
      userId,
      token,
      expiresAt,
      used: false
    });
    return resetToken;
  } catch (error) {
    logger.error('Error creating reset token:', error);
    throw error;
  }
};

/**
 * Find reset token by token string
 * @param {string} token - Reset token
 * @returns {Promise<Object|null>} Token record or null
 */
const findByToken = async (token) => {
  try {
    const resetToken = await ResetToken.findOne({
      where: { token }
    });
    return resetToken;
  } catch (error) {
    logger.error('Error finding reset token:', error);
    throw error;
  }
};

/**
 * Mark token as used
 * @param {string} tokenId - Token ID
 * @returns {Promise<boolean>} Success status
 */
const markAsUsed = async (tokenId) => {
  try {
    const [updatedCount] = await ResetToken.update(
      { used: true },
      { where: { id: tokenId } }
    );
    return updatedCount > 0;
  } catch (error) {
    logger.error('Error marking token as used:', error);
    throw error;
  }
};

/**
 * Delete expired tokens (cleanup job)
 * @returns {Promise<number>} Number of deleted tokens
 */
const deleteExpiredTokens = async () => {
  try {
    const deletedCount = await ResetToken.destroy({
      where: {
        expiresAt: {
          [Op.lt]: new Date()
        }
      }
    });
    logger.info(`Deleted ${deletedCount} expired tokens`);
    return deletedCount;
  } catch (error) {
    logger.error('Error deleting expired tokens:', error);
    throw error;
  }
};

/**
 * Delete all tokens for a user
 * @param {string} userId - User ID
 * @returns {Promise<number>} Number of deleted tokens
 */
const deleteUserTokens = async (userId) => {
  try {
    const deletedCount = await ResetToken.destroy({
      where: { userId }
    });
    return deletedCount;
  } catch (error) {
    logger.error('Error deleting user tokens:', error);
    throw error;
  }
};

module.exports = {
  createToken,
  findByToken,
  markAsUsed,
  deleteExpiredTokens,
  deleteUserTokens
};