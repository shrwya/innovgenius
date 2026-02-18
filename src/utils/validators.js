// utils/validators.js

export const validators = {
  fullName: (value) => {
    if (!value.trim()) return { valid: false, error: 'Full name is required' };
    if (value.trim().split(' ').length < 2) return { valid: false, error: 'Please enter your first and last name' };
    if (value.length < 3) return { valid: false, error: 'Name seems too short' };
    return { valid: true };
  },

  dob: (value) => {
    if (!value) return { valid: false, error: 'Date of birth is required' };
    const date = new Date(value);
    const now = new Date();
    const age = (now - date) / (1000 * 60 * 60 * 24 * 365);
    if (isNaN(date.getTime())) return { valid: false, error: 'Enter a valid date' };
    if (age < 18) return { valid: false, error: 'You must be at least 18 years old' };
    if (age > 120) return { valid: false, error: 'Please enter a valid date' };
    return { valid: true };
  },

  pan: (value) => {
    // Indian PAN format: ABCDE1234F
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!value) return { valid: false, error: 'PAN / Aadhaar is required' };
    const upper = value.toUpperCase();
    if (!panRegex.test(upper)) {
      return {
        valid: false,
        error: 'Invalid PAN format',
        suggestion: upper.length === 10 ? `Did you mean ${upper}?` : null
      };
    }
    return { valid: true };
  },

  phone: (value) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) return { valid: false, error: 'Phone number is required' };
    if (clean.length < 10) return { valid: false, error: `${10 - clean.length} more digits needed` };
    if (clean.length > 12) return { valid: false, error: 'Phone number too long' };
    return { valid: true };
  },

  email: (value) => {
    if (!value) return { valid: false, error: 'Email is required' };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      // Try to suggest a fix
      const suggestion = !value.includes('@')
        ? `${value}@gmail.com`
        : value.includes('gmial') ? value.replace('gmial', 'gmail') : null;
      return {
        valid: false,
        error: 'Enter a valid email address',
        suggestion
      };
    }
    return { valid: true };
  },

  address: (value) => {
    if (!value.trim()) return { valid: false, error: 'Address is required' };
    if (value.trim().length < 10) return { valid: false, error: 'Please enter your full address' };
    return { valid: true };
  },

  pincode: (value) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) return { valid: false, error: 'PIN code is required' };
    if (clean.length !== 6) return { valid: false, error: 'PIN code must be 6 digits' };
    return { valid: true };
  }
};

export const formatPhone = (value) => {
  const clean = value.replace(/\D/g, '');
  if (clean.length <= 5) return clean;
  if (clean.length <= 10) return `${clean.slice(0, 5)}-${clean.slice(5)}`;
  return `+${clean.slice(0, 2)} ${clean.slice(2, 7)}-${clean.slice(7, 12)}`;
};