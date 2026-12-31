/**
 * Reusable form validation helpers for FleetPulse.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s\-().]{7,20}$/;
const MIN_PASSWORD_LENGTH = 6;

export function validateRequired(value, fieldLabel) {
  if (!value || !String(value).trim()) {
    return `${fieldLabel} is required`;
  }
  return null;
}

export function validateEmail(email) {
  const requiredError = validateRequired(email, 'Email');
  if (requiredError) return requiredError;
  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Enter a valid email address';
  }
  return null;
}

export function validatePhone(phone) {
  const requiredError = validateRequired(phone, 'Phone number');
  if (requiredError) return requiredError;
  if (!PHONE_REGEX.test(phone.trim())) {
    return 'Enter a valid phone number';
  }
  return null;
}

export function validatePassword(password, minLength = MIN_PASSWORD_LENGTH) {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters`;
  }
  return null;
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return null;
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
}

export function validateRegisterForm({
  name,
  email,
  phone,
  companyName,
  password,
  confirmPassword,
}) {
  const errors = {};
  const nameError = validateRequired(name, 'Name');
  const emailError = validateEmail(email);
  const phoneError = validatePhone(phone);
  const companyError = validateRequired(companyName, 'Company name');
  const passwordError = validatePassword(password);
  const confirmError = validateConfirmPassword(password, confirmPassword);

  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (phoneError) errors.phone = phoneError;
  if (companyError) errors.companyName = companyError;
  if (passwordError) errors.password = passwordError;
  if (confirmError) errors.confirmPassword = confirmError;

  return errors;
}
