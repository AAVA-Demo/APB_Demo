/**
 * Rate Limit Repository
 * 
 * Data access layer for rate limiting.
 * 
 * @module RateLimitRepository
 */

const { v4: uuidv4 } = require('uuid');

// In-memory storage for demonstration (replace with actual database in production)
const rateLimits = new Map();

/**
 * Find rate limit by email hash
 * 
 * @param {string} emailHash - Hashed email address
 * @returns {Promise<Object|null>} Rate limit record or null
 */
const findByEmailHash = async (emailHash) => {
  return rateLimits.get(emailHash) || null;
};

/**
 * Create new rate limit record
 * 
 * @param {Object} data - Rate limit data
 * @param {string} data.emailHash - Hashed email
 * @param {number} data.requestCount - Request count
 * @param {Date} data.windowStart - Window start timestamp
 * @param {Date} data.lastRequestAt - Last request timestamp
 * @returns {Promise<Object>} Created record
 */
const create = async ({ emailHash, requestCount, windowStart, lastRequestAt }) => {
  const id = uuidv4();
  const rateLimit = {
    id,
    emailHash,
    requestCount,
    windowStart,
    lastRequestAt
  };

  rateLimits.set(emailHash, rateLimit);
  return rateLimit;
};

/**
 * Increment request count
 * 
 * @param {string} emailHash - Hashed email address
 * @returns {Promise<Object>} Updated record
 */
const increment = async (emailHash) => {
  const rateLimit = rateLimits.get(emailHash);
  if (rateLimit) {
    rateLimit.requestCount++;
    rateLimit.lastRequestAt = new Date();
    rateLimits.set(emailHash, rateLimit);
    return rateLimit;
  }
  return null;
};

/**
 * Reset counter for email
 * 
 * @param {string} emailHash - Hashed email address
 * @returns {Promise<boolean>} Success status
 */
const resetCounter = async (emailHash) => {
  rateLimits.delete(emailHash);
  return true;
};

module.exports = {
  findByEmailHash,
  create,
  increment,
  resetCounter
};