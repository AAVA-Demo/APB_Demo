/**
 * Validation Utilities
 * 
 * Client-side validation functions for form inputs.
 * 
 * @module validation
 */

/**
 * Validate email address format
 * 
 * @implements AC-6: Inline validation for email format
 * 
 * @param {string} email - Email address to validate
 * @returns {string} Error message if invalid, empty string if valid
 */
export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return 'Email address is required';
  }

  // RFC 5322 compliant email regex (simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }

  // Additional checks
  if (email.length > 254) {
    return 'Email address is too long';
  }

  const [localPart, domain] = email.split('@');
  
  if (localPart.length > 64) {
    return 'Email address is invalid';
  }

  if (domain.length > 255) {
    return 'Email domain is invalid';
  }

  return '';
};

/**
 * Normalize email address
 * 
 * @param {string} email - Email address
 * @returns {string} Normalized email (lowercase, trimmed)
 */
export const normalizeEmail = (email) => {
  return email.trim().toLowerCase();
};

export default {
  validateEmail,
  normalizeEmail
};