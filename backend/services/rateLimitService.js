const logger = require('../utils/logger');

// In-memory store for rate limiting (use Redis in production)
const rateLimitStore = new Map();

const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES || '15') * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '3');

/**
 * Check if request is within rate limit
 * @param {string} identifier - Unique identifier (IP address or email)
 * @param {number} maxRequests - Maximum requests allowed
 * @param {number} windowMs - Time window in milliseconds
 * @returns {Object} Rate limit status
 */
const checkRateLimit = (identifier, maxRequests = RATE_LIMIT_MAX_REQUESTS, windowMs = RATE_LIMIT_WINDOW_MS) => {
  const now = Date.now();
  const key = `ratelimit:${identifier}`;
  
  // Get or create rate limit record
  let record = rateLimitStore.get(key);
  
  if (!record) {
    record = {
      count: 0,
      resetTime: now + windowMs
    };
  }
  
  // Reset if window has passed
  if (now > record.resetTime) {
    record = {
      count: 0,
      resetTime: now + windowMs
    };
  }
  
  // Check if limit exceeded
  if (record.count >= maxRequests) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000);
    logger.warn(`Rate limit exceeded for ${identifier}`);
    return {
      allowed: false,
      retryAfter,
      limit: maxRequests,
      remaining: 0
    };
  }
  
  // Increment counter
  record.count++;
  rateLimitStore.set(key, record);
  
  return {
    allowed: true,
    limit: maxRequests,
    remaining: maxRequests - record.count,
    resetTime: record.resetTime
  };
};

/**
 * Clean up expired rate limit records
 */
const cleanupExpiredRecords = () => {
  const now = Date.now();
  let cleanedCount = 0;
  
  for (const [key, record] of rateLimitStore.entries()) {
    if (now > record.resetTime) {
      rateLimitStore.delete(key);
      cleanedCount++;
    }
  }
  
  if (cleanedCount > 0) {
    logger.debug(`Cleaned up ${cleanedCount} expired rate limit records`);
  }
};

// Run cleanup every 5 minutes
setInterval(cleanupExpiredRecords, 5 * 60 * 1000);

module.exports = {
  checkRateLimit,
  cleanupExpiredRecords
};