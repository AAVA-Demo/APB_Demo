const rateLimitService = require('../services/rateLimitService');
const logger = require('../utils/logger');

/**
 * Rate limiting middleware
 * @param {Object} options - Rate limit options
 * @returns {Function} Express middleware
 */
const rateLimitMiddleware = (options = {}) => {
  const {
    maxRequests = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '3'),
    windowMinutes = parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES || '15'),
    keyGenerator = (req) => req.ip
  } = options;

  const windowMs = windowMinutes * 60 * 1000;

  return (req, res, next) => {
    const identifier = keyGenerator(req);
    const rateLimitResult = rateLimitService.checkRateLimit(identifier, maxRequests, windowMs);

    // Set rate limit headers
    res.set({
      'X-RateLimit-Limit': rateLimitResult.limit,
      'X-RateLimit-Remaining': rateLimitResult.remaining
    });

    if (!rateLimitResult.allowed) {
      res.set('Retry-After', rateLimitResult.retryAfter);
      
      logger.warn(`Rate limit exceeded for ${identifier}`, {
        path: req.path,
        method: req.method
      });

      return res.status(429).json({
        success: false,
        message: 'Too many requests. Please try again later.',
        retryAfter: rateLimitResult.retryAfter
      });
    }

    next();
  };
};

module.exports = rateLimitMiddleware;