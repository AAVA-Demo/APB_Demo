/**
 * Logger Utility
 * 
 * Structured logging for backend operations.
 * 
 * @module logger
 */

const LOG_LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG'
};

const log = (level, message, context = {}) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...context
  };

  // In production, this would use a proper logging library like Winston
  console.log(JSON.stringify(logEntry));
};

const error = (message, context) => log(LOG_LEVELS.ERROR, message, context);
const warn = (message, context) => log(LOG_LEVELS.WARN, message, context);
const info = (message, context) => log(LOG_LEVELS.INFO, message, context);
const debug = (message, context) => log(LOG_LEVELS.DEBUG, message, context);

module.exports = {
  error,
  warn,
  info,
  debug
};