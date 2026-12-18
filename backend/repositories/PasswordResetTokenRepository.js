/**
 * Password Reset Token Repository
 * 
 * Data access layer for password reset tokens.
 * 
 * @module PasswordResetTokenRepository
 */

const { v4: uuidv4 } = require('uuid');

// In-memory storage for demonstration (replace with actual database in production)
const tokens = new Map();

/**
 * Create a new password reset token
 * 
 * @param {Object} data - Token data
 * @param {string} data.userId - User ID
 * @param {string} data.tokenHash - Hashed token
 * @param {Date} data.expiresAt - Expiration timestamp
 * @param {string} data.ipAddress - Request IP address
 * @param {string} data.userAgent - Request user agent
 * @returns {Promise<Object>} Created token record
 */
const create = async ({ userId, tokenHash, expiresAt, ipAddress, userAgent }) => {
  const id = uuidv4();
  const token = {
    id,
    userId,
    tokenHash,
    createdAt: new Date(),
    expiresAt,
    usedAt: null,
    ipAddress,
    userAgent
  };

  tokens.set(id, token);
  return token;
};

/**
 * Find token by hash
 * 
 * @param {string} tokenHash - Hashed token
 * @returns {Promise<Object|null>} Token record or null
 */
const findByTokenHash = async (tokenHash) => {
  for (const token of tokens.values()) {
    if (token.tokenHash === tokenHash && !token.usedAt) {
      return token;
    }
  }
  return null;
};

/**
 * Mark token as used
 * 
 * @param {string} id - Token ID
 * @returns {Promise<boolean>} Success status
 */
const markAsUsed = async (id) => {
  const token = tokens.get(id);
  if (token) {
    token.usedAt = new Date();
    tokens.set(id, token);
    return true;
  }
  return false;
};

/**
 * Delete expired tokens (cleanup)
 * 
 * @returns {Promise<number>} Number of deleted tokens
 */
const deleteExpired = async () => {
  const now = new Date();
  let deletedCount = 0;

  for (const [id, token] of tokens.entries()) {
    if (token.expiresAt < now) {
      tokens.delete(id);
      deletedCount++;
    }
  }

  return deletedCount;
};

module.exports = {
  create,
  findByTokenHash,
  markAsUsed,
  deleteExpired
};