import React from 'react';

/**
 * Button Component
 * 
 * Reusable button component with loading state and variants.
 * 
 * @component
 */
const Button = ({ 
  children, 
  type = 'button', 
  variant = 'primary', 
  fullWidth = false, 
  loading = false, 
  disabled = false,
  onClick,
  ...props 
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const fullWidthClass = fullWidth ? 'btn-full-width' : '';
  const loadingClass = loading ? 'btn-loading' : '';
  
  const className = [baseClass, variantClass, fullWidthClass, loadingClass]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={className}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="btn-spinner" aria-hidden="true"></span>}
      <span className={loading ? 'btn-text-loading' : ''}>
        {children}
      </span>
    </button>
  );
};

export default Button;