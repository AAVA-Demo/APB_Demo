const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const authMiddleware = require('../middleware/authMiddleware');
const { apiLimiter } = require('../middleware/rateLimitMiddleware');
const {
  validateRescheduleAppointment,
  validateCheckAvailability
} = require('../middleware/validationMiddleware');

/**
 * @route   GET /api/appointments
 * @desc    Get user appointments
 * @access  Private
 */
router.get(
  '/',
  authMiddleware.authenticate,
  apiLimiter,
  appointmentController.getAppointments
);

/**
 * @route   GET /api/appointments/availability
 * @desc    Check appointment availability
 * @access  Private
 */
router.get(
  '/availability',
  authMiddleware.authenticate,
  apiLimiter,
  validateCheckAvailability,
  appointmentController.checkAvailability
);

/**
 * @route   POST /api/appointments/:id/reschedule
 * @desc    Reschedule appointment
 * @access  Private
 */
router.post(
  '/:id/reschedule',
  authMiddleware.authenticate,
  apiLimiter,
  validateRescheduleAppointment,
  appointmentController.rescheduleAppointment
);

module.exports = router;