const RateLimitRepository = require('../repositories/RateLimitRepository');

/**
 * Rate Limit Service
 * 
 * Enforces rate limiting for password reset requests.
 * 
 * @module RateLimitService
 * @implements FR-006: Rate Limiting
 * @implements AC-5: Rate limit enforcement
 */

const MAX_REQUESTS = parseInt(process.env.PASSWORD_RESET_RATE_LIMIT_MAX) || 5;
const WINDOW_HOURS = parseInt(process.env.PASSWORD_RESET_RATE_LIMIT_WINDOW_HOURS) || 1;

/**
 * Check if email has exceeded rate limit
 * 
 * @param {string} emailHash - Hashed email address
 * @returns {Promise<boolean>} True if rate limited, false otherwise
 */
const checkRateLimit = async (emailHash) => {
  const windowStart = new Date(Date.now() - WINDOW_HOURS * 60 * 60 * 1000);
  
  const rateLimit = await RateLimitRepository.findByEmailHash(emailHash);

  if (!rateLimit) {
    return false; // No previous requests
  }

  // Check if window has expired
  if (rateLimit.windowStart < windowStart) {
    // Window expired, reset counter
    await RateLimitRepository.resetCounter(emailHash);
    return false;
  }

  // Check if limit exceeded
  return rateLimit.requestCount >= MAX_REQUESTS;
};

/**
 * Increment rate limit counter
 * 
 * @param {string} emailHash - Hashed email address
 */
const incrementRateLimit = async (emailHash) => {
  const windowStart = new Date(Date.now() - WINDOW_HOURS * 60 * 60 * 1000);
  
  const rateLimit = await RateLimitRepository.findByEmailHash(emailHash);

  if (!rateLimit || rateLimit.windowStart < windowStart) {
    // Create new rate limit record
    await RateLimitRepository.create({
      emailHash,
      requestCount: 1,
      windowStart: new Date(),
      lastRequestAt: new Date()
    });
  } else {
    // Increment existing counter
    await RateLimitRepository.increment(emailHash);
  }
};

/**
 * Reset rate limit for email
 * 
 * @param {string} emailHash - Hashed email address
 */
const resetRateLimit = async (emailHash) => {
  await RateLimitRepository.resetCounter(emailHash);
};

module.exports = {
  checkRateLimit,
  incrementRateLimit,
  resetRateLimit
};