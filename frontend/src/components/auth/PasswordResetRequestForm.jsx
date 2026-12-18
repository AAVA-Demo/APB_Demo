import React, { useState } from 'react';
import { usePasswordResetRequest } from '../../hooks/usePasswordResetRequest';
import { validateEmail } from '../../validation/emailValidation';
import Button from '../common/Button';
import TextInput from '../common/TextInput';
import ValidationMessage from '../common/ValidationMessage';
import PasswordResetConfirmation from './PasswordResetConfirmation';
import './PasswordResetRequestForm.css';

/**
 * Password Reset Request Form Component
 * 
 * Form component with email input, validation, and submission logic.
 * Handles client-side validation and displays appropriate feedback.
 * 
 * Features:
 * - Email format validation
 * - Loading state during submission
 * - Error handling and display
 * - Success confirmation message
 * 
 * @component
 * @returns {JSX.Element} Password reset request form
 */
const PasswordResetRequestForm = () => {
  const [email, setEmail] = useState('');
  const [validationError, setValidationError] = useState('');
  const { submitRequest, loading, error, success } = usePasswordResetRequest();

  /**
   * Handle email input change
   * Clears validation errors when user types
   */
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (validationError) {
      setValidationError('');
    }
  };

  /**
   * Handle form submission
   * Validates email and submits reset request
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    const validation = validateEmail(email);
    if (!validation.isValid) {
      setValidationError(validation.errors[0]);
      return;
    }
    
    // Submit request
    await submitRequest(email);
  };

  // Show confirmation message after successful submission
  if (success) {
    return <PasswordResetConfirmation email={email} />;
  }

  return (
    <form onSubmit={handleSubmit} className="password-reset-form" noValidate>
      <div className="form-group">
        <TextInput
          name="email"
          type="email"
          label="Email Address"
          value={email}
          onChange={handleEmailChange}
          placeholder="Enter your email address"
          error={validationError || error}
          disabled={loading}
          autoFocus
          required
        />
        
        {(validationError || error) && (
          <ValidationMessage 
            message={validationError || error} 
            type="error" 
          />
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        loading={loading}
        disabled={loading || !email}
        fullWidth
      >
        {loading ? 'Sending...' : 'Send Reset Link'}
      </Button>

      <div className="form-info">
        <p>
          <strong>Note:</strong> For security reasons, you will receive the same 
          message whether or not the email address is registered.
        </p>
      </div>
    </form>
  );
};

export default PasswordResetRequestForm;