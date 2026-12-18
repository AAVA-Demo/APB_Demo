import React, { useEffect, useState } from 'react';
import { validateEmail } from '../../utils/validation';

/**
 * EmailInput Component
 * 
 * Reusable email input component with real-time validation.
 * 
 * @component
 * @implements FR-002: Inline validation for email format
 * @implements AC-6: Inline validation
 */
const EmailInput = ({ 
  value, 
  onChange, 
  error, 
  disabled = false, 
  autoFocus = false 
}) => {
  const [touched, setTouched] = useState(false);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (touched && value) {
      const validationError = validateEmail(value);
      setLocalError(validationError);
      onChange(value, validationError);
    } else if (!value && touched) {
      setLocalError('Email address is required');
      onChange(value, 'Email address is required');
    } else {
      setLocalError('');
      onChange(value, '');
    }
  }, [value, touched]);

  const handleBlur = () => {
    setTouched(true);
  };

  const handleChange = (e) => {
    onChange(e.target.value, localError);
  };

  const displayError = error || localError;

  return (
    <div className="form-group">
      <label htmlFor="email" className="form-label">
        Email Address
      </label>
      <input
        id="email"
        type="email"
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="you@example.com"
        disabled={disabled}
        autoFocus={autoFocus}
        className={`form-input ${displayError && touched ? 'form-input-error' : ''}`}
        aria-invalid={!!displayError && touched}
        aria-describedby={displayError && touched ? 'email-error' : undefined}
      />
      {displayError && touched && (
        <span id="email-error" className="form-error" role="alert">
          {displayError}
        </span>
      )}
    </div>
  );
};

export default EmailInput;