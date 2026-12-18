import React from 'react';
import './TextInput.css';

/**
 * Reusable Text Input Component
 * 
 * Text input with label, validation, and error display.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.name - Input name
 * @param {string} props.type - Input type (text, email, password)
 * @param {string} props.label - Input label
 * @param {string} props.value - Input value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.error - Error message
 * @param {boolean} props.disabled - Disabled state
 * @param {boolean} props.required - Required field
 * @param {boolean} props.autoFocus - Auto focus on mount
 * @returns {JSX.Element} Text input component
 */
const TextInput = ({
  name,
  type = 'text',
  label,
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  required = false,
  autoFocus = false,
  ...rest
}) => {
  const inputClassName = [
    'text-input',
    error ? 'text-input-error' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className="text-input-wrapper">
      {label && (
        <label htmlFor={name} className="text-input-label">
          {label}
          {required && <span className="required-indicator">*</span>}
        </label>
      )}
      
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        className={inputClassName}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
    </div>
  );
};

export default TextInput;