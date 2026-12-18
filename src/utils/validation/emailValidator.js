/**
 * Email Validator
 * 
 * Utility for validating email addresses.
 */

// RFC 5322 compliant email regex (simplified)
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Validate email address format
 * 
 * @param {string} email - Email address to validate
 * @returns {string|null} Error message if invalid, null if valid
 */
export const validateEmail = (email) => {
  // Check if email is provided
  if (!email) {
    return 'Email is required';
  }

  // Check if email is a string
  if (typeof email !== 'string') {
    return 'Email must be a string';
  }

  // Trim whitespace
  const trimmedEmail = email.trim();

  // Check if empty after trimming
  if (trimmedEmail.length === 0) {
    return 'Email is required';
  }

  // Check length
  if (trimmedEmail.length > 255) {
    return 'Email is too long';
  }

  // Check format
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return 'Please provide a valid email address';
  }

  return null;
};

/**
 * Check if email format is valid (boolean)
 * 
 * @param {string} email - Email address to check
 * @returns {boolean} True if valid, false otherwise
 */
export const isValidEmail = (email) => {
  return validateEmail(email) === null;
};
