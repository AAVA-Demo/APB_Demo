const crypto = require('crypto');

/**
 * Generate a cryptographically secure random token
 * @param {number} length - Token length in bytes (default: 32)
 * @returns {string} URL-safe token string
 */
const generateSecureToken = (length = 32) => {
  return crypto.randomBytes(length).toString('base64url');
};

/**
 * Generate token expiry timestamp
 * @param {number} minutes - Minutes until expiry (default: 30)
 * @returns {Date} Expiry timestamp
 */
const generateExpiryTime = (minutes = 30) => {
  const expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + minutes);
  return expiry;
};

module.exports = {
  generateSecureToken,
  generateExpiryTime
};