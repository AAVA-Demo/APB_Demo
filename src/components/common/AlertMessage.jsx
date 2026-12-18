import React from 'react';

/**
 * AlertMessage Component
 * 
 * Displays alert messages with different types (success, error, info, warning).
 * 
 * @component
 */
const AlertMessage = ({ type = 'info', message }) => {
  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
    warning: '⚠'
  };

  return (
    <div className={`alert alert-${type}`} role="alert">
      <span className="alert-icon" aria-hidden="true">
        {icons[type]}
      </span>
      <span className="alert-message">{message}</span>
    </div>
  );
};

export default AlertMessage;