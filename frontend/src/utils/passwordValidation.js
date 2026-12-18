/**
 * Calculate password strength
 * @param {string} password - Password to evaluate
 * @returns {Object} Strength score and requirements
 */
export const calculatePasswordStrength = (password) => {
  const requirements = [
    {
      text: 'At least 8 characters',
      met: password.length >= 8
    },
    {
      text: 'Contains uppercase letter',
      met: /[A-Z]/.test(password)
    },
    {
      text: 'Contains lowercase letter',
      met: /[a-z]/.test(password)
    },
    {
      text: 'Contains number',
      met: /[0-9]/.test(password)
    },
    {
      text: 'Contains special character',
      met: /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)
    }
  ];

  const metCount = requirements.filter(req => req.met).length;
  const score = metCount;

  let level = 'weak';
  if (score >= 4) level = 'strong';
  else if (score >= 3) level = 'medium';

  return {
    score,
    level,
    requirements
  };
};

/**
 * Validate password against policy
 * @param {string} password - Password to validate
 * @returns {Object} Validation result
 */
export const validatePassword = (password) => {
  const { requirements } = calculatePasswordStrength(password);
  const allMet = requirements.every(req => req.met);

  return {
    valid: allMet,
    errors: requirements.filter(req => !req.met).map(req => req.text)
  };
};