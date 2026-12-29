import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPLAINT_CATEGORIES } from '../../data/legalData.js';
import {
  COMPLAINT_FORM_LIMITS,
  COMPLAINT_REQUIRED_FIELDS,
  COMPLAINT_REQUIRED_FIELD_ORDER,
  validateComplaintForm,
  getFirstComplaintFormError,
  getComplaintFormCompletion,
  buildComplaintPreviewText,
} from './complaintFormLogic.js';

const VALID_DRAFT = {
  complainantName: 'Aarav Sharma',
  category: 'Cybercrime & Digital Abuse',
  subject: 'UPI fraud of Rs 10,000',
  issueSummary: 'Money was debited after a phishing link on 20 Dec 2026.',
  sellerName: 'Unknown UPI Merchant',
  orderRef: 'UTR123456789',
  purchaseDate: '2026-12-20',
  amount: 'Rs 10,000',
  remedySought: 'Refund of stolen amount',
};

test('complaint form defines exactly name, category, subject, and description required fields', () => {
  assert.deepEqual(COMPLAINT_REQUIRED_FIELD_ORDER, [
    'name',
    'category',
    'subject',
    'description',
  ]);
  assert.deepEqual(
    COMPLAINT_REQUIRED_FIELDS.map((f) => f.label),
    ['Name', 'Category', 'Subject', 'Description']
  );
  assert.deepEqual(
    COMPLAINT_REQUIRED_FIELDS.map((f) => f.draftKey),
    ['complainantName', 'category', 'subject', 'issueSummary']
  );
  assert.deepEqual(
    COMPLAINT_REQUIRED_FIELDS.map((f) => f.domId),
    ['prep-name', 'prep-cat', 'prep-subject', 'prep-summary']
  );
  assert.equal(COMPLAINT_REQUIRED_FIELDS[3].multiline, true);
  assert.equal(COMPLAINT_FORM_LIMITS.name, 80);
  assert.equal(COMPLAINT_FORM_LIMITS.category, 60);
  assert.equal(COMPLAINT_FORM_LIMITS.subject, 140);
  assert.equal(COMPLAINT_FORM_LIMITS.description, 2000);
});

test('validateComplaintForm catches missing and whitespace-only core fields and accepts valid drafts', () => {
  const empty = validateComplaintForm({});
  assert.equal(empty.valid, false);
  assert.deepEqual(Object.keys(empty.errors), [
    'name',
    'category',
    'subject',
    'description',
  ]);

  const defaultLike = validateComplaintForm({
    complainantName: '',
    category: COMPLAINT_CATEGORIES[0].name,
    subject: '   ',
    issueSummary: '\n\t ',
  });
  assert.equal(defaultLike.valid, false);
  assert.equal(defaultLike.errors.name.length > 0, true);
  assert.equal(defaultLike.errors.category, undefined);
  assert.equal(defaultLike.errors.subject.length > 0, true);
  assert.equal(defaultLike.errors.description.length > 0, true);

  const ok = validateComplaintForm(VALID_DRAFT);
  assert.deepEqual(ok, { valid: true, errors: {} });

  assert.equal(validateComplaintForm(null).valid, false);
  assert.equal(validateComplaintForm(undefined).valid, false);
  assert.equal(validateComplaintForm('bad-input').valid, false);
});

test('validateComplaintForm enforces maximum lengths matching store clamps', () => {
  const maxOk = {
    complainantName: 'N'.repeat(80),
    category: 'C'.repeat(60),
    subject: 'S'.repeat(140),
    issueSummary: 'D'.repeat(2000),
  };
  assert.equal(validateComplaintForm(maxOk).valid, true);

  const over = {
    ...maxOk,
    complainantName: 'N'.repeat(81),
    category: 'C'.repeat(61),
    subject: 'S'.repeat(141),
    issueSummary: 'D'.repeat(2001),
  };
  const res = validateComplaintForm(over);
  assert.equal(res.valid, false);
  for (const key of ['name', 'category', 'subject', 'description']) {
    assert.match(res.errors[key], /characters or fewer/);
  }

  assert.equal(
    validateComplaintForm({ ...VALID_DRAFT, complainantName: 123456 }).valid,
    true
  );
});

test('getFirstComplaintFormError returns first failing field in form order with DOM id', () => {
  assert.equal(getFirstComplaintFormError(VALID_DRAFT), null);
  assert.equal(getFirstComplaintFormError(null).field, 'name');

  const missingSubject = getFirstComplaintFormError({
    complainantName: 'Aarav',
    category: 'Consumer Complaints',
    subject: '',
    issueSummary: '',
  });
  assert.equal(missingSubject.field, 'subject');
  assert.equal(missingSubject.domId, 'prep-subject');

  const missingCatAndName = getFirstComplaintFormError({
    category: '  ',
    subject: 'Valid subject',
    issueSummary: 'Valid description',
  });
  assert.equal(missingCatAndName.field, 'name');
  assert.equal(missingCatAndName.domId, 'prep-name');
});

test('getComplaintFormCompletion reports completed, total, and percent safely', () => {
  assert.deepEqual(getComplaintFormCompletion(null), {
    completed: 0,
    total: 4,
    percent: 0,
  });
  assert.deepEqual(
    getComplaintFormCompletion({
      complainantName: 'Aarav',
      category: 'Consumer Complaints',
    }),
    { completed: 2, total: 4, percent: 50 }
  );
  assert.deepEqual(getComplaintFormCompletion(VALID_DRAFT), {
    completed: 4,
    total: 4,
    percent: 100,
  });
});

test('buildComplaintPreviewText renders core fields and safe placeholders without undefined', () => {
  const text = buildComplaintPreviewText(VALID_DRAFT);
  assert.ok(text.startsWith('FORMAL COMPLAINT DRAFT (Prepared with Claimora)'));
  assert.ok(text.includes('1. Complainant Name: Aarav Sharma'));
  assert.ok(text.includes('2. Complaint Category: Cybercrime & Digital Abuse'));
  assert.ok(text.includes('3. Subject: UPI fraud of Rs 10,000'));
  assert.ok(text.includes('DESCRIPTION / FACTS:\nMoney was debited after a phishing link on 20 Dec 2026.'));
  assert.ok(text.includes('RELIEF / REMEDY SOUGHT:\nRefund of stolen amount'));

  for (const input of [null, undefined, {}]) {
    const fallbackText = buildComplaintPreviewText(input);
    assert.equal(typeof fallbackText, 'string');
    assert.ok(fallbackText.includes('1. Complainant Name: [Your Full Name]'));
    assert.ok(fallbackText.includes('2. Complaint Category: [Select Complaint Category]'));
    assert.ok(fallbackText.includes('3. Subject: [Short Complaint Subject]'));
    assert.ok(
      fallbackText.includes(
        '[Describe clearly what happened, dates, and prior support tickets.]'
      )
    );
    assert.ok(!fallbackText.includes('undefined'));
    assert.ok(!fallbackText.includes('null'));
  }

  const whitespaceDescription = buildComplaintPreviewText({
    ...VALID_DRAFT,
    issueSummary: '   \n  ',
  });
  assert.ok(whitespaceDescription.includes('[Describe clearly what happened'));
});
