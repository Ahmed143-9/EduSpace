// Validation utility functions

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  // At least 8 characters, one uppercase, one lowercase, one number
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return re.test(password);
};

export const validateName = (name) => {
  // At least 2 characters, only letters, spaces, hyphens, and apostrophes
  const re = /^[a-zA-Z\s\-']+$/;
  return re.test(name) && name.trim().length >= 2;
};

export const validatePhone = (phone) => {
  // Basic phone validation (adjust regex based on your requirements)
  const re = /^[\+]?[1-9][\d]{0,15}$/;
  return re.test(phone);
};

export const validateRequired = (value) => {
  return value !== undefined && value !== null && value.toString().trim() !== '';
};

export const validateMinLength = (value, minLength) => {
  return value.toString().length >= minLength;
};

export const validateMaxLength = (value, maxLength) => {
  return value.toString().length <= maxLength;
};

export const validateNumber = (value) => {
  return !isNaN(value) && !isNaN(parseFloat(value));
};

export const validatePositiveNumber = (value) => {
  return validateNumber(value) && parseFloat(value) > 0;
};

export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
};

// Form validation helper
export const validateForm = (formData, rules) => {
  const errors = {};

  for (const field in rules) {
    const value = formData[field];
    const fieldRules = rules[field];
    const fieldErrors = [];

    for (const rule of fieldRules) {
      if (rule.required && !validateRequired(value)) {
        fieldErrors.push(rule.message || `${field} is required`);
        break;
      }

      if (value !== undefined && value !== null && value.toString().trim() !== '') {
        if (rule.minLength && !validateMinLength(value, rule.minLength)) {
          fieldErrors.push(rule.message || `${field} must be at least ${rule.minLength} characters`);
        }

        if (rule.maxLength && !validateMaxLength(value, rule.maxLength)) {
          fieldErrors.push(rule.message || `${field} must be no more than ${rule.maxLength} characters`);
        }

        if (rule.email && !validateEmail(value)) {
          fieldErrors.push(rule.message || 'Please enter a valid email address');
        }

        if (rule.password && !validatePassword(value)) {
          fieldErrors.push(rule.message || 'Password must be at least 8 characters with uppercase, lowercase, and number');
        }

        if (rule.name && !validateName(value)) {
          fieldErrors.push(rule.message || 'Please enter a valid name');
        }

        if (rule.number && !validateNumber(value)) {
          fieldErrors.push(rule.message || 'Please enter a valid number');
        }

        if (rule.positive && !validatePositiveNumber(value)) {
          fieldErrors.push(rule.message || 'Please enter a positive number');
        }

        if (rule.url && !validateUrl(value)) {
          fieldErrors.push(rule.message || 'Please enter a valid URL');
        }

        // Custom validator
        if (rule.validator && typeof rule.validator === 'function') {
          const customResult = rule.validator(value);
          if (customResult !== true) {
            fieldErrors.push(customResult || rule.message || 'Invalid value');
          }
        }
      }
    }

    if (fieldErrors.length > 0) {
      errors[field] = fieldErrors;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export default {
  validateEmail,
  validatePassword,
  validateName,
  validatePhone,
  validateRequired,
  validateMinLength,
  validateMaxLength,
  validateNumber,
  validatePositiveNumber,
  validateUrl,
  validateForm
};