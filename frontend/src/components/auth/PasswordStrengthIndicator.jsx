import React from 'react';
import { calculatePasswordStrength } from '../../utils/passwordValidation';
import '../../styles/PasswordStrength.css';

const PasswordStrengthIndicator = ({ password }) => {
  const strength = calculatePasswordStrength(password);

  const getStrengthColor = () => {
    switch (strength.level) {
      case 'weak': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'strong': return '#28a745';
      default: return '#6c757d';
    }
  };

  return (
    <div className="password-strength-indicator">
      <div className="strength-bar-container">
        <div 
          className="strength-bar"
          style={{ 
            width: `${strength.score * 25}%`,
            backgroundColor: getStrengthColor()
          }}
        />
      </div>
      <div className="strength-label" style={{ color: getStrengthColor() }}>
        Password Strength: {strength.level}
      </div>
      <div className="strength-requirements">
        <ul>
          {strength.requirements.map((req, index) => (
            <li key={index} className={req.met ? 'met' : 'unmet'}>
              {req.met ? '✓' : '○'} {req.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;