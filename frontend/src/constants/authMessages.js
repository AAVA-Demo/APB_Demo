/**
 * Authentication Messages
 * 
 * Centralized authentication-related messages and copy.
 * Ensures consistent messaging across the application.
 */

export const AUTH_MESSAGES = {
  // Password Reset Messages
  PASSWORD_RESET_REQUESTED: 
    'If an account exists for this email address, a reset link has been sent. ' +
    'Please check your inbox and follow the instructions.',
  
  PASSWORD_RESET_SUCCESS: 
    'Your password has been successfully reset. You can now log in with your new password.',
  
  PASSWORD_RESET_EXPIRED: 
    'This password reset link has expired. Please request a new one.',
  
  PASSWORD_RESET_INVALID: 
    'This password reset link is invalid or has already been used. Please request a new one.',
  
  PASSWORD_RESET_FEATURE_DISABLED: 
    'Password reset is currently unavailable. Please contact support for assistance.',
  
  // Validation Messages
  EMAIL_REQUIRED: 'Email address is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  EMAIL_TOO_LONG: 'Email address is too long',
  
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORD_MISMATCH: 'Passwords do not match',
  
  // Error Messages
  NETWORK_ERROR: 
    'Unable to connect to the server. Please check your internet connection and try again.',
  
  SERVER_ERROR: 
    'An unexpected error occurred. Please try again later.',
  
  RATE_LIMIT_ERROR: 
    'Too many requests. Please wait a few minutes before trying again.',
  
  // Success Messages
  LOGIN_SUCCESS: 'Welcome back!',
  LOGOUT_SUCCESS: 'You have been successfully logged out.',
  
  // Info Messages
  CHECK_EMAIL: 'Please check your email for further instructions.',
  LINK_EXPIRES: 'This link will expire in 30 minutes.',
  
  // Security Messages
  SECURITY_NOTE: 
    'For security reasons, we show the same message whether or not the email address is registered.',
  
  PASSWORD_REQUIREMENTS: 
    'Password must be at least 8 characters and include uppercase, lowercase, number, and special character.'
};

export default AUTH_MESSAGES;