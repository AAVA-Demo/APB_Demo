import React, { useState } from 'react';
import './Login.css';

/**
 * Login Component
 * 
 * Implements user login interface with:
 * - Email/username and password input fields
 * - Client-side validation (mandatory fields and email format)
 * - Password visibility toggle
 * - Forgot password navigation
 * - Responsive design
 * - WCAG 2.1 AA accessibility compliance
 * 
 * @component
 * @example
 * return (
 *   <Login />
 * )
 */
const Login = () => {
  // Form state management
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  });

  // Validation error state
  const [errors, setErrors] = useState({
    identifier: '',
    password: ''
  });

  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Validates email format using standard email regex
   * @param {string} email - Email address to validate
   * @returns {boolean} - True if valid email format
   */
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Validates form fields
   * @returns {boolean} - True if all validations pass
   */
  const validateForm = () => {
    const newErrors = {
      identifier: '',
      password: ''
    };

    let isValid = true;

    // Validate identifier (email/username)
    if (!formData.identifier.trim()) {
      newErrors.identifier = 'Email or username is required';
      isValid = false;
    } else if (formData.identifier.includes('@') && !isValidEmail(formData.identifier)) {
      // Only validate email format if identifier contains '@'
      newErrors.identifier = 'Please enter a valid email address';
      isValid = false;
    }

    // Validate password
    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  /**
   * Handles input field changes
   * @param {Event} e - Input change event
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for the field being edited
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Toggles password visibility
   */
  const handleTogglePassword = () => {
    setShowPassword(prev => !prev);
  };

  /**
   * Handles form submission
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Run client-side validation
    if (!validateForm()) {
      return;
    }

    // Set submitting state
    setIsSubmitting(true);

    // Frontend submission handler (no backend integration in this story)
    console.log('Form validation passed. Ready for backend integration.');
    console.log('Form data:', { identifier: formData.identifier, password: '[MASKED]' });

    // Reset submitting state after simulated processing
    setTimeout(() => {
      setIsSubmitting(false);
      // In production, this would trigger backend authentication
    }, 1000);
  };

  /**
   * Handles forgot password navigation
   */
  const handleForgotPassword = (e) => {
    e.preventDefault();
    // Navigate to password recovery route
    // In production, use React Router: navigate('/forgot-password')
    console.log('Navigating to password recovery...');
    window.location.href = '/forgot-password';
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Application Logo */}
        <div className="login-header">
          <img 
            src="/logo.png" 
            alt="Application Logo" 
            className="login-logo"
            onError={(e) => {
              // Fallback if logo not found
              e.target.style.display = 'none';
            }}
          />
          <h1 className="login-title">Login</h1>
        </div>

        {/* Login Form */}
        <form 
          className="login-form" 
          onSubmit={handleSubmit}
          noValidate
          aria-label="Login form"
        >
          {/* Email/Username Field */}
          <div className="form-group">
            <label 
              htmlFor="identifier" 
              className="form-label"
            >
              Email or Username
              <span className="required-indicator" aria-label="required">*</span>
            </label>
            <input
              type="text"
              id="identifier"
              name="identifier"
              className={`form-input ${errors.identifier ? 'input-error' : ''}`}
              value={formData.identifier}
              onChange={handleInputChange}
              placeholder="Enter your email or username"
              aria-required="true"
              aria-invalid={!!errors.identifier}
              aria-describedby={errors.identifier ? 'identifier-error' : undefined}
              autoComplete="username"
            />
            {errors.identifier && (
              <span 
                id="identifier-error" 
                className="error-message"
                role="alert"
              >
                {errors.identifier}
              </span>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label 
              htmlFor="password" 
              className="form-label"
            >
              Password
              <span className="required-indicator" aria-label="required">*</span>
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                aria-required="true"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={handleTogglePassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                tabIndex="0"
              >
                {showPassword ? (
                  <span className="toggle-icon" aria-hidden="true">👁️</span>
                ) : (
                  <span className="toggle-icon" aria-hidden="true">👁️‍🗨️</span>
                )}
              </button>
            </div>
            {errors.password && (
              <span 
                id="password-error" 
                className="error-message"
                role="alert"
              >
                {errors.password}
              </span>
            )}
          </div>

          {/* Forgot Password Link */}
          <div className="form-actions">
            <a 
              href="/forgot-password" 
              className="forgot-password-link"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="login-btn"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;