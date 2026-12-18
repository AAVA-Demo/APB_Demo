const { body, param, query, validationResult } = require('express-validator');
const validationService = require('../services/validationService');

/**
 * Validation middleware for password reset request
 */
const validatePasswordResetRequest = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email format')
    .normalizeEmail(),
  
  handleValidationErrors
];

/**
 * Validation middleware for reset password
 */
const validateResetPassword = [
  body('token')
    .trim()
    .notEmpty()
    .withMessage('Reset token is required'),
  
  body('newPassword')
    .trim()
    .notEmpty()
    .withMessage('New password is required')
    .custom((value) => {
      const validation = validationService.validatePassword(value);
      if (!validation.valid) {
        throw new Error(validation.errors.join(', '));
      }
      return true;
    }),
  
  handleValidationErrors
];

/**
 * Validation middleware for token parameter
 */
const validateTokenParam = [
  param('token')
    .trim()
    .notEmpty()
    .withMessage('Token is required'),
  
  handleValidationErrors
];

/**
 * Validation middleware for reschedule appointment
 */
const validateRescheduleAppointment = [
  param('id')
    .trim()
    .notEmpty()
    .withMessage('Appointment ID is required')
    .isUUID()
    .withMessage('Invalid appointment ID format'),
  
  body('newDate')
    .trim()
    .notEmpty()
    .withMessage('New date is required')
    .custom((value) => {
      const validation = validationService.validateDate(value);
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      return true;
    }),
  
  body('newTime')
    .trim()
    .notEmpty()
    .withMessage('New time is required')
    .custom((value) => {
      const validation = validationService.validateTime(value);
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      return true;
    }),
  
  body('reason')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Reason must not exceed 500 characters'),
  
  // Validate that date/time is in the future
  body().custom((value, { req }) => {
    const validation = validationService.validateAppointmentDateTime(
      req.body.newDate,
      req.body.newTime
    );
    if (!validation.valid) {
      throw new Error(validation.error);
    }
    return true;
  }),
  
  handleValidationErrors
];

/**
 * Validation middleware for check availability
 */
const validateCheckAvailability = [
  query('date')
    .trim()
    .notEmpty()
    .withMessage('Date is required')
    .custom((value) => {
      const validation = validationService.validateDate(value);
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      return true;
    }),
  
  query('time')
    .trim()
    .notEmpty()
    .withMessage('Time is required')
    .custom((value) => {
      const validation = validationService.validateTime(value);
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      return true;
    }),
  
  query('duration')
    .optional()
    .isInt({ min: 15, max: 480 })
    .withMessage('Duration must be between 15 and 480 minutes'),
  
  handleValidationErrors
];

/**
 * Handle validation errors
 */
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: errors.array().map(err => ({
          field: err.param,
          message: err.msg,
          value: err.value
        }))
      }
    });
  }
  
  next();
}

module.exports = {
  validatePasswordResetRequest,
  validateResetPassword,
  validateTokenParam,
  validateRescheduleAppointment,
  validateCheckAvailability
};