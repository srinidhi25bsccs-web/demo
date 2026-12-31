import {
  validateConfirmPassword,
  validateEmail,
  validateLoginForm,
  validatePassword,
  validatePhone,
  validateRegisterForm,
  validateRequired,
} from '../validation';

describe('validation utilities', () => {
  test('validateRequired checks empty and whitespace strings', () => {
    expect(validateRequired('', 'Name')).toBe('Name is required');
    expect(validateRequired('   ', 'Name')).toBe('Name is required');
    expect(validateRequired('Rajesh', 'Name')).toBeNull();
  });

  test('validateEmail validates email format', () => {
    expect(validateEmail('')).toBe('Email is required');
    expect(validateEmail('invalid-email')).toBe('Enter a valid email address');
    expect(validateEmail('user@fleetpulse.com')).toBeNull();
  });

  test('validatePhone validates phone format', () => {
    expect(validatePhone('')).toBe('Phone number is required');
    expect(validatePhone('123')).toBe('Enter a valid phone number');
    expect(validatePhone('+91 98765 43210')).toBeNull();
  });

  test('validatePassword enforces minimum length', () => {
    expect(validatePassword('')).toBe('Password is required');
    expect(validatePassword('12345')).toBe(
      'Password must be at least 6 characters'
    );
    expect(validatePassword('secret123')).toBeNull();
  });

  test('validateConfirmPassword checks matching passwords', () => {
    expect(validateConfirmPassword('secret123', '')).toBe(
      'Please confirm your password'
    );
    expect(validateConfirmPassword('secret123', 'different')).toBe(
      'Passwords do not match'
    );
    expect(validateConfirmPassword('secret123', 'secret123')).toBeNull();
  });

  test('validateLoginForm returns errors for invalid input and empty object for valid', () => {
    expect(validateLoginForm({ email: 'bad', password: '123' })).toEqual({
      email: 'Enter a valid email address',
      password: 'Password must be at least 6 characters',
    });
    expect(
      validateLoginForm({ email: 'a@b.com', password: 'password1' })
    ).toEqual({});
  });

  test('validateRegisterForm validates all registration fields', () => {
    const errors = validateRegisterForm({
      name: '',
      email: 'bad',
      phone: '12',
      companyName: '',
      password: '123',
      confirmPassword: '456',
    });
    expect(Object.keys(errors)).toEqual([
      'name',
      'email',
      'phone',
      'companyName',
      'password',
      'confirmPassword',
    ]);
  });
});
