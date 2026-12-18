class ValidationService {
  /**
   * Validate email format
   */
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return {
      valid: emailRegex.test(email),
      error: emailRegex.test(email) ? null : 'Invalid email format'
    };
  }

  /**
   * Validate password against policy
   */
  validatePassword(password) {
    const errors = [];

    // Minimum length
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }

    // Maximum length (prevent DoS)
    if (password.length > 128) {
      errors.push('Password must not exceed 128 characters');
    }

    // Uppercase letter
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }

    // Lowercase letter
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }

    // Number
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }

    // Special character
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Validate date format (YYYY-MM-DD)
   */
  validateDate(dateString) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(dateString)) {
      return { valid: false, error: 'Invalid date format. Use YYYY-MM-DD' };
    }

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return { valid: false, error: 'Invalid date' };
    }

    return { valid: true, error: null };
  }

  /**
   * Validate time format (HH:MM)
   */
  validateTime(timeString) {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(timeString)) {
      return { valid: false, error: 'Invalid time format. Use HH:MM' };
    }

    return { valid: true, error: null };
  }

  /**
   * Validate appointment date/time (must be in future)
   */
  validateAppointmentDateTime(date, time) {
    const dateValidation = this.validateDate(date);
    if (!dateValidation.valid) {
      return dateValidation;
    }

    const timeValidation = this.validateTime(time);
    if (!timeValidation.valid) {
      return timeValidation;
    }

    const appointmentDateTime = new Date(`${date}T${time}:00`);
    const now = new Date();

    if (appointmentDateTime <= now) {
      return { valid: false, error: 'Appointment must be scheduled in the future' };
    }

    return { valid: true, error: null };
  }
}

module.exports = new ValidationService();