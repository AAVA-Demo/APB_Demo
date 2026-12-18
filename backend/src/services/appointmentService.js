const { Appointment, User } = require('../models');
const { Op } = require('sequelize');
const logger = require('../utils/logger');

class AppointmentService {
  /**
   * Get user appointments with filters
   */
  async getUserAppointments(userId, filters = {}) {
    try {
      const where = { userId };

      // Apply status filter
      if (filters.status) {
        where.status = filters.status;
      }

      // Apply date range filter
      if (filters.startDate || filters.endDate) {
        where.scheduledDate = {};
        if (filters.startDate) {
          where.scheduledDate[Op.gte] = new Date(filters.startDate);
        }
        if (filters.endDate) {
          where.scheduledDate[Op.lte] = new Date(filters.endDate);
        }
      }

      const appointments = await Appointment.findAndCountAll({
        where,
        order: [['scheduledDate', 'ASC'], ['scheduledTime', 'ASC']],
        include: [
          {
            model: User,
            attributes: ['id', 'email', 'firstName', 'lastName']
          }
        ]
      });

      logger.info('Appointments retrieved', {
        userId,
        count: appointments.count
      });

      return appointments;
    } catch (error) {
      logger.error('Error retrieving appointments', {
        error: error.message,
        userId
      });
      throw error;
    }
  }

  /**
   * Reschedule appointment
   */
  async rescheduleAppointment(appointmentId, userId, newDate, newTime, reason) {
    try {
      // Find appointment
      const appointment = await Appointment.findOne({
        where: { id: appointmentId, userId }
      });

      if (!appointment) {
        const error = new Error('Appointment not found');
        error.name = 'NotFoundError';
        error.statusCode = 404;
        throw error;
      }

      // Check if appointment is already cancelled
      if (appointment.status === 'Cancelled') {
        const error = new Error('Cannot reschedule a cancelled appointment');
        error.name = 'ValidationError';
        error.statusCode = 400;
        throw error;
      }

      // Store old date/time for audit log
      const oldDateTime = {
        date: appointment.scheduledDate,
        time: appointment.scheduledTime
      };

      // Check availability
      const availability = await this.checkAvailability(
        newDate,
        newTime,
        appointment.duration
      );

      if (!availability.available) {
        const error = new Error('Selected time slot is not available');
        error.name = 'ValidationError';
        error.statusCode = 400;
        error.details = availability;
        throw error;
      }

      // TODO: Check rescheduling limits (GAP-01)
      // TODO: Check minimum advance notice (GAP-06)

      // Update appointment
      await appointment.update({
        scheduledDate: newDate,
        scheduledTime: newTime,
        status: 'Rescheduled',
        notes: appointment.notes ? `${appointment.notes}\n\nRescheduled: ${reason || 'No reason provided'}` : `Rescheduled: ${reason || 'No reason provided'}`
      });

      logger.info('Appointment rescheduled', {
        appointmentId,
        userId,
        oldDate: oldDateTime.date,
        newDate,
        oldTime: oldDateTime.time,
        newTime
      });

      return {
        appointment,
        oldDateTime
      };
    } catch (error) {
      logger.error('Error rescheduling appointment', {
        error: error.message,
        appointmentId,
        userId
      });
      throw error;
    }
  }

  /**
   * Check time slot availability
   */
  async checkAvailability(date, time, duration = 60) {
    try {
      // TODO: Implement business hours validation (GAP-02)
      // TODO: Implement buffer time validation (GAP-02)
      // TODO: Implement blackout periods (GAP-02)

      // Check for conflicts
      const conflicts = await this.detectConflicts(date, time, duration);

      if (conflicts.length > 0) {
        // Find alternative slots
        const alternativeSlots = await this.findAlternativeSlots(date, duration);

        return {
          available: false,
          conflicts,
          alternativeSlots,
          message: 'Time slot is not available due to conflicts'
        };
      }

      return {
        available: true,
        conflicts: [],
        alternativeSlots: [],
        message: 'Time slot is available'
      };
    } catch (error) {
      logger.error('Error checking availability', {
        error: error.message,
        date,
        time
      });
      throw error;
    }
  }

  /**
   * Detect scheduling conflicts
   */
  async detectConflicts(date, time, duration) {
    try {
      // Convert time to minutes for comparison
      const [hours, minutes] = time.split(':').map(Number);
      const requestedStartMinutes = hours * 60 + minutes;
      const requestedEndMinutes = requestedStartMinutes + duration;

      // Find appointments on the same date
      const appointments = await Appointment.findAll({
        where: {
          scheduledDate: date,
          status: { [Op.in]: ['Scheduled', 'Rescheduled'] }
        }
      });

      const conflicts = [];

      for (const appointment of appointments) {
        const [apptHours, apptMinutes] = appointment.scheduledTime.split(':').map(Number);
        const apptStartMinutes = apptHours * 60 + apptMinutes;
        const apptEndMinutes = apptStartMinutes + appointment.duration;

        // Check for overlap
        if (
          (requestedStartMinutes >= apptStartMinutes && requestedStartMinutes < apptEndMinutes) ||
          (requestedEndMinutes > apptStartMinutes && requestedEndMinutes <= apptEndMinutes) ||
          (requestedStartMinutes <= apptStartMinutes && requestedEndMinutes >= apptEndMinutes)
        ) {
          conflicts.push({
            appointmentId: appointment.id,
            scheduledTime: appointment.scheduledTime,
            duration: appointment.duration,
            type: appointment.appointmentType
          });
        }
      }

      return conflicts;
    } catch (error) {
      logger.error('Error detecting conflicts', {
        error: error.message,
        date,
        time
      });
      throw error;
    }
  }

  /**
   * Find alternative time slots
   */
  async findAlternativeSlots(date, duration, maxSlots = 5) {
    try {
      const alternatives = [];
      const startHour = 9; // Business hours start
      const endHour = 17; // Business hours end
      const slotInterval = 30; // 30-minute intervals

      for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += slotInterval) {
          const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
          const conflicts = await this.detectConflicts(date, time, duration);

          if (conflicts.length === 0) {
            alternatives.push({ date, time });
            if (alternatives.length >= maxSlots) {
              return alternatives;
            }
          }
        }
      }

      return alternatives;
    } catch (error) {
      logger.error('Error finding alternative slots', {
        error: error.message,
        date
      });
      throw error;
    }
  }
}

module.exports = new AppointmentService();