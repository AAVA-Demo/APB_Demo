/**
 * Backend Validation Utilities
 * 
 * Server-side validation functions.
 * 
 * @module validation
 */

/**
 * Validate email address format
 * 
 * @param {string} email - Email address to validate
 * @returns {string} Error message if invalid, empty string if valid
 */
const validateEmail = (email) => {
  if (!email || typeof email !== 'string' || email.trim() === '') {
    return 'Email address is required';
  }

  // RFC 5322 compliant email regex (simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return 'Invalid email format';
  }

  if (email.length > 254) {
    return 'Email address is too long';
  }

  const [localPart, domain] = email.split('@');
  
  if (localPart.length > 64) {
    return 'Email address is invalid';
  }

  if (domain && domain.length > 255) {
    return 'Email domain is invalid';
  }

  return '';
};

module.exports = {
  validateEmail
};