import React from 'react';
import './LoadingSpinner.css';

/**
 * Reusable Loading Spinner Component
 * 
 * Displays animated loading indicator.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.size - Spinner size (small, medium, large)
 * @param {string} props.color - Spinner color
 * @returns {JSX.Element} Loading spinner component
 */
const LoadingSpinner = ({ size = 'medium', color = 'currentColor' }) => {
  const className = `loading-spinner loading-spinner-${size}`;

  return (
    <div className={className} role="status" aria-label="Loading">
      <svg
        className="spinner-svg"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          className="spinner-circle"
          cx="12"
          cy="12"
          r="10"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;