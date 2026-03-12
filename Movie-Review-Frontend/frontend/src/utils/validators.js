/**
 * Form Validators
 * Common validation functions for form fields
 */

// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation (min 8 chars, at least one letter and one number)
export const validatePassword = (password) => {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
  return passwordRegex.test(password);
};

// Username validation (3-20 chars, alphanumeric and underscore)
export const validateUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

// Required field validation
export const validateRequired = (value) => {
  return value && value.toString().trim().length > 0;
};

// Min length validation
export const validateMinLength = (value, minLength) => {
  return value && value.length >= minLength;
};

// Max length validation
export const validateMaxLength = (value, maxLength) => {
  return value && value.length <= maxLength;
};

// Number validation
export const validateNumber = (value) => {
  return !isNaN(parseFloat(value)) && isFinite(value);
};

// URL validation
export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Rating validation (1-5 or 1-10)
export const validateRating = (rating, max = 5) => {
  const num = parseFloat(rating);
  return validateNumber(num) && num >= 1 && num <= max;
};

export default {
  validateEmail,
  validatePassword,
  validateUsername,
  validateRequired,
  validateMinLength,
  validateMaxLength,
  validateNumber,
  validateURL,
  validateRating,
};
