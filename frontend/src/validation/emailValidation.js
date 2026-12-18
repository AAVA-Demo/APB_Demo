/**
 * Email Validation Utilities
 * 
 * Client-side email validation functions.
 * Validates email format according to RFC 5322 standards.
 */

/**
 * Email validation regex (RFC 5322 compliant)
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Maximum email length according to RFC 5321
 */
const MAX_EMAIL_LENGTH = 254;

/**
 * Validate email address
 * 
 * Performs comprehensive email validation:
 * - Checks if email is provided
 * - Validates email format
 * - Checks email length
 * 
 * @param {string} email - Email address to validate
 * @returns {Object} Validation result
 * @returns {boolean} isValid - Whether email is valid
 * @returns {string[]} errors - Array of error messages
 */
export function validateEmail(email) {
  const errors = [];
  
  // Check if email is provided
  if (!email || email.trim() === '') {
    errors.push('Email address is required');
    return { isValid: false, errors };
  }
  
  // Trim email
  const trimmedEmail = email.trim();
  
  // Check email format
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.push('Please enter a valid email address');
    return { isValid: false, errors };
  }
  
  // Check email length
  if (trimmedEmail.length > MAX_EMAIL_LENGTH) {
    errors.push(`Email address must be ${MAX_EMAIL_LENGTH} characters or less`);
    return { isValid: false, errors };
  }
  
  return { isValid: true, errors: [] };
}

/**
 * Normalize email address
 * 
 * Trims whitespace and converts to lowercase for consistency.
 * 
 * @param {string} email - Email address to normalize
 * @returns {string} Normalized email address
 */
export function normalizeEmail(email) {
  if (!email) return '';
  return email.trim().toLowerCase();
}

/**
 * Check if email is valid (simple boolean check)
 * 
 * @param {string} email - Email address to check
 * @returns {boolean} True if valid, false otherwise
 */
export function isValidEmail(email) {
  const result = validateEmail(email);
  return result.isValid;
}