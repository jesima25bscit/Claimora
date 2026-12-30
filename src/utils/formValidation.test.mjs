import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateNameField,
  validateEmailField,
  validatePasswordField,
  validateAuthFields,
  validateOptionalDate,
  validateOptionalAmount,
  validateOptionalPhone,
  validateQuickFillFields,
  validateSavedNote,
} from './formValidation.js';

test('name and email fields give specific, actionable messages', () => {
  assert.match(validateNameField(''), /enter your full name/i);
  assert.match(validateNameField('A'), /at least 2 characters/i);
  assert.equal(validateNameField('Aarav Sharma'), null);
  assert.match(validateEmailField(''), /enter your email/i);
  assert.match(validateEmailField('not-an-email'), /name@example\.com/i);
  assert.match(validateEmailField('a'.repeat(250) + '@example.com'), /254 characters/i);
  assert.equal(validateEmailField('  User@Example.com '), null);
});

test('password validation distinguishes login and registration rules', () => {
  assert.match(validatePasswordField('', 'login'), /enter your password/i);
  assert.equal(validatePasswordField('short', 'login'), null);
  assert.match(validatePasswordField('short', 'register'), /at least 8 characters/i);
  assert.match(validatePasswordField('onlyletters', 'register'), /letter and one number/i);
  assert.equal(validatePasswordField('strongpass1', 'register'), null);
  assert.match(validatePasswordField('a'.repeat(129), 'login'), /128 characters/i);
});

test('auth field validation returns per-field errors for both modes', () => {
  const register = validateAuthFields({ name: '', email: 'bad', password: 'abcdefgh' }, 'register');
  assert.equal(register.valid, false);
  assert.ok(register.errors.name);
  assert.ok(register.errors.email);
  assert.ok(register.errors.password);
  const login = validateAuthFields({ email: 'user@example.com', password: 'anything' }, 'login');
  assert.equal(login.valid, true);
  assert.deepEqual(login.errors, {});
});

test('optional date rejects malformed, nonexistent, and future dates', () => {
  const today = '2026-12-30';
  assert.equal(validateOptionalDate('', today), null);
  assert.equal(validateOptionalDate('2026-12-30', today), null);
  assert.match(validateOptionalDate('30-12-2026', today), /YYYY-MM-DD/i);
  assert.match(validateOptionalDate('2026-02-31', today), /does not exist/i);
  assert.match(validateOptionalDate('2026-12-31', today), /future/i);
});

test('amount and phone helpers accept common formats and reject junk', () => {
  assert.equal(validateOptionalAmount(''), null);
  assert.equal(validateOptionalAmount('₹4,999'), null);
  assert.equal(validateOptionalAmount('INR 12,500.50'), null);
  assert.match(validateOptionalAmount('twelve thousand'), /digits/i);
  assert.equal(validateOptionalPhone('+91 98765 43210'), null);
  assert.equal(validateOptionalPhone('1800-123-456'), null);
  assert.match(validateOptionalPhone('123'), /7 to 15 digits/i);
  assert.match(validateOptionalPhone('98765abc123'), /7 to 15 digits/i);
});

test('quick fill and saved note validators guard lengths and control characters', () => {
  assert.equal(validateQuickFillFields({ yourName: 'Aarav', yourPhone: '9876543210', orderOrRef: 'INV-1', amount: '₹500' }).valid, true);
  const bad = validateQuickFillFields({ yourName: 'A'.repeat(81), yourPhone: '123', amount: 'free' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.yourName);
  assert.ok(bad.errors.yourPhone);
  assert.ok(bad.errors.amount);
  assert.equal(validateSavedNote('Case #42'), null);
  assert.match(validateSavedNote('x'.repeat(501)), /500 characters/i);
  assert.match(validateSavedNote('bad\u0000char'), /unsupported characters/i);
});
