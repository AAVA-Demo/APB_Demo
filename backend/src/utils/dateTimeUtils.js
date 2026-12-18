class DateTimeUtils {
  /**
   * Format date to YYYY-MM-DD
   * @param {Date} date - Date object
   * @returns {string} - Formatted date string
   */
  formatDate(date) {
    if (!(date instanceof Date)) {
      date = new Date(date);
    }
    return date.toISOString().split('T')[0];
  }

  /**
   * Format time to HH:MM
   * @param {Date} date - Date object
   * @returns {string} - Formatted time string
   */
  formatTime(date) {
    if (!(date instanceof Date)) {
      date = new Date(date);
    }
    return date.toTimeString().split(' ')[0].substring(0, 5);
  }

  /**
   * Parse date and time strings into Date object
   * @param {string} dateString - Date string (YYYY-MM-DD)
   * @param {string} timeString - Time string (HH:MM)
   * @returns {Date} - Date object
   */
  parseDateTime(dateString, timeString) {
    return new Date(`${dateString}T${timeString}:00`);
  }

  /**
   * Add minutes to a date
   * @param {Date} date - Date object
   * @param {number} minutes - Minutes to add
   * @returns {Date} - New date object
   */
  addMinutes(date, minutes) {
    return new Date(date.getTime() + minutes * 60000);
  }

  /**
   * Add days to a date
   * @param {Date} date - Date object
   * @param {number} days - Days to add
   * @returns {Date} - New date object
   */
  addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  /**
   * Check if date is in the past
   * @param {Date} date - Date object
   * @returns {boolean} - True if date is in the past
   */
  isPast(date) {
    return date < new Date();
  }

  /**
   * Check if date is in the future
   * @param {Date} date - Date object
   * @returns {boolean} - True if date is in the future
   */
  isFuture(date) {
    return date > new Date();
  }

  /**
   * Get difference in minutes between two dates
   * @param {Date} date1 - First date
   * @param {Date} date2 - Second date
   * @returns {number} - Difference in minutes
   */
  getDifferenceInMinutes(date1, date2) {
    return Math.floor((date2 - date1) / 60000);
  }

  /**
   * Check if two date ranges overlap
   * @param {Date} start1 - Start of first range
   * @param {Date} end1 - End of first range
   * @param {Date} start2 - Start of second range
   * @param {Date} end2 - End of second range
   * @returns {boolean} - True if ranges overlap
   */
  doRangesOverlap(start1, end1, start2, end2) {
    return start1 < end2 && end1 > start2;
  }
}

module.exports = new DateTimeUtils();