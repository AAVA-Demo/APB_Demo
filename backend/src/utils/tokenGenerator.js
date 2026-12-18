const crypto = require('crypto');

class TokenGenerator {
  /**
   * Generate cryptographically secure random token
   * @param {number} length - Token length in bytes (default: 64)
   * @returns {string} - Hex-encoded token
   */
  generateSecureToken(length = 64) {
    const tokenLength = parseInt(process.env.PASSWORD_RESET_TOKEN_LENGTH) || length;
    return crypto.randomBytes(tokenLength).toString('hex');
  }

  /**
   * Generate random numeric code (for OTP, etc.)
   * @param {number} length - Code length (default: 6)
   * @returns {string} - Numeric code
   */
  generateNumericCode(length = 6) {
    const min = Math.pow(10, length - 1);
    const max = Math.pow(10, length) - 1;
    return Math.floor(Math.random() * (max - min + 1) + min).toString();
  }

  /**
   * Generate UUID v4
   * @returns {string} - UUID
   */
  generateUUID() {
    return crypto.randomUUID();
  }
}

module.exports = new TokenGenerator();