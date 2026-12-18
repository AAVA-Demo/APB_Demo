const bcrypt = require('bcrypt');

class PasswordHasher {
  /**
   * Hash password using bcrypt
   * @param {string} password - Plain text password
   * @returns {Promise<string>} - Hashed password
   */
  async hashPassword(password) {
    const rounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    return bcrypt.hash(password, rounds);
  }

  /**
   * Compare password with hash
   * @param {string} password - Plain text password
   * @param {string} hash - Hashed password
   * @returns {Promise<boolean>} - True if password matches
   */
  async comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
  }

  /**
   * Hash token (for storing reset tokens)
   * @param {string} token - Plain text token
   * @returns {Promise<string>} - Hashed token
   */
  async hashToken(token) {
    // Use lower rounds for tokens since they're already random
    return bcrypt.hash(token, 10);
  }

  /**
   * Compare token with hash
   * @param {string} token - Plain text token
   * @param {string} hash - Hashed token
   * @returns {Promise<boolean>} - True if token matches
   */
  async compareToken(token, hash) {
    return bcrypt.compare(token, hash);
  }
}

module.exports = new PasswordHasher();