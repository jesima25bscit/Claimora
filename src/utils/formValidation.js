export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_PASSWORD_LENGTH = 128;
export const MAX_NAME_LENGTH = 80;
export const MAX_NOTE_LENGTH = 500;

export function hasControlChars(value) {
  return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(String(value ?? ''));
}

export function validateNameField(value) {
  const text = String(value ?? '').trim();
  if (!text) return 'Please enter your full name.';
  if (text.length < 2) return 'Name must be at least 2 characters.';
  if (text.length > MAX_NAME_LENGTH) return `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  if (hasControlChars(text)) return 'Name contains unsupported characters. Please remove them.';
  return null;
}

export function validateEmailField(value) {
  const text = String(value ?? '').trim().toLowerCase();
  if (!text) return 'Please enter your email address.';
  if (text.length > MAX_EMAIL_LENGTH) return `Email must be ${MAX_EMAIL_LENGTH} characters or fewer.`;
  if (!EMAIL_REGEX.test(text)) {
    return 'Enter a valid email address, e.g., name@example.com.';
  }
  return null;
}

export function validatePasswordField(value, mode = 'login') {
  const text = String(value ?? '');
  if (!text) return 'Please enter your password.';
  if (text.length > MAX_PASSWORD_LENGTH) {
    return `Password must be ${MAX_PASSWORD_LENGTH} characters or fewer.`;
  }
  if (mode === 'register') {
    if (text.length < 8) return 'Password must be at least 8 characters long.';
    if (!/[A-Za-z]/.test(text) || !/[0-9]/.test(text)) {
      return 'Include at least one letter and one number.';
    }
  }
  return null;
}

export function validateAuthFields(values, mode = 'login') {
  const errors = {};
  const emailError = validateEmailField(values?.email);
  const passwordError = validatePasswordField(values?.password, mode);
  if (mode === 'register') {
    const nameError = validateNameField(values?.name);
    if (nameError) errors.name = nameError;
  }
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateOptionalText(value, label, maxLength) {
  const text = String(value ?? '').trim();
  if (!text) return null;
  if (text.length > maxLength) return `${label} must be ${maxLength} characters or fewer.`;
  if (hasControlChars(text)) return `${label} contains unsupported characters. Please remove them.`;
  return null;
}

export function validateOptionalDate(value, todayIso = new Date().toISOString().slice(0, 10)) {
  const text = String(value ?? '').trim();
  if (!text) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return 'Choose a date in YYYY-MM-DD format (or leave it blank).';
  }
  const [year, month, day] = text.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return 'That date does not exist. Please choose a valid date.';
  }
  if (text > todayIso) return 'The incident date cannot be in the future.';
  return null;
}

export function validateOptionalAmount(value) {
  const text = String(value ?? '').trim();
  if (!text) return null;
  if (text.length > 40) return 'Amount must be 40 characters or fewer.';
  if (hasControlChars(text)) return 'Amount contains unsupported characters.';
  if (!/[0-9]/.test(text) || !/^[\d\s,./₹$€£RsINRUSD-]+$/i.test(text)) {
    return 'Enter an amount with digits, e.g., 4999, ₹4,999, or INR 12,500.50.';
  }
  return null;
}

export function validateOptionalPhone(value) {
  const text = String(value ?? '').trim();
  if (!text) return null;
  if (text.length > 30) return 'Phone number must be 30 characters or fewer.';
  const digits = text.replace(/\D/g, '');
  if (hasControlChars(text) || digits.length < 7 || digits.length > 15 || !/^[\d\s+()-]+$/.test(text)) {
    return 'Enter a phone number with 7 to 15 digits (spaces, +, -, and parentheses are fine).';
  }
  return null;
}

export function validateQuickFillFields(values) {
  const errors = {};
  const checks = [
    ['yourName', validateOptionalText(values?.yourName, 'Name', MAX_NAME_LENGTH)],
    ['yourPhone', validateOptionalPhone(values?.yourPhone)],
    ['orderOrRef', validateOptionalText(values?.orderOrRef, 'Reference ID', 80)],
    ['amount', validateOptionalAmount(values?.amount)],
  ];
  for (const [key, message] of checks) {
    if (message) errors[key] = message;
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSavedNote(value) {
  const text = String(value ?? '');
  if (text.length > MAX_NOTE_LENGTH) return `Note must be ${MAX_NOTE_LENGTH} characters or fewer.`;
  if (hasControlChars(text)) return 'Note contains unsupported characters. Please remove them.';
  return null;
}
