const logger = require('../utils/logger');

/**
 * Global error handler middleware
 */
const errorHandlerMiddleware = (err, req, res, next) => {
  // Log error
  logger.error('Error occurred', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    ip: req.ip
  });

  // Default error response
  let statusCode = err.statusCode || 500;
  let errorResponse = {
    success: false,
    error: {
      code: err.name || 'INTERNAL_SERVER_ERROR',
      message: err.message || 'An unexpected error occurred'
    }
  };

  // Handle specific error types
  switch (err.name) {
    case 'ValidationError':
      statusCode = 400;
      if (err.details) {
        errorResponse.error.details = err.details;
      }
      break;

    case 'NotFoundError':
      statusCode = 404;
      break;

    case 'UnauthorizedError':
      statusCode = 401;
      break;

    case 'ForbiddenError':
      statusCode = 403;
      break;

    case 'ConflictError':
      statusCode = 409;
      break;

    case 'SequelizeValidationError':
    case 'SequelizeUniqueConstraintError':
      statusCode = 400;
      errorResponse.error.code = 'VALIDATION_ERROR';
      errorResponse.error.message = 'Validation failed';
      errorResponse.error.details = err.errors?.map(e => ({
        field: e.path,
        message: e.message
      }));
      break;

    case 'SequelizeDatabaseError':
      statusCode = 500;
      errorResponse.error.code = 'DATABASE_ERROR';
      errorResponse.error.message = 'Database operation failed';
      break;

    default:
      // Don't expose internal error details in production
      if (process.env.NODE_ENV === 'production') {
        errorResponse.error.message = 'An unexpected error occurred';
      }
  }

  // Include stack trace in development
  if (process.env.NODE_ENV === 'development') {
    errorResponse.error.stack = err.stack;
  }

  res.status(statusCode).json(errorResponse);
};

module.exports = errorHandlerMiddleware;