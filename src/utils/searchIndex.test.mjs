import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSearchCorpus, searchLegalContent } from './searchIndex.js';
import {
  normalizeEmail,
  validateRegistration,
  hashPassword,
} from './authUtils.js';
import {
  CONSUMER_RIGHTS,
  CITIZEN_RIGHTS,
  CONSUMER_RESPONSIBILITIES,
  CITIZEN_RESPONSIBILITIES,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STEPS,
  REQUIRED_INFORMATION,
  LEGAL_DEFINITIONS,
  CONSUMER_LAWS,
  DECISION_GUIDES,
  OFFICIAL_HELPLINES,
  LEGAL_DOCUMENT_TEMPLATES,
  FAQ_ITEMS,
  EDUCATIONAL_ARTICLES,
  APP_HELP_GUIDE,
} from '../data/legalData.js';

test('legal dataset includes all required Claimora domains and new categories', () => {
  assert.ok(CONSUMER_RIGHTS.length >= 6);
  assert.ok(CITIZEN_RIGHTS.length >= 4);
  assert.ok(CONSUMER_RESPONSIBILITIES.length >= 5);
  assert.ok(CITIZEN_RESPONSIBILITIES.length >= 3);
  assert.equal(COMPLAINT_CATEGORIES.length, 8);

  const categoryNames = COMPLAINT_CATEGORIES.map((c) => c.name.toLowerCase()).join(' ');
  for (const expected of [
    'fraud',
    'defective',
    'overcharging',
    'misleading',
    'consumer complaints',
    'cybercrime',
    'workplace',
    'public services',
  ]) {
    assert.ok(categoryNames.includes(expected), `Missing category: ${expected}`);
  }

  assert.equal(COMPLAINT_STEPS.length, 6);
  assert.ok(REQUIRED_INFORMATION.length >= 5);
  assert.ok(LEGAL_DEFINITIONS.length >= 10);
  assert.ok(CONSUMER_LAWS.length >= 4);
  assert.ok(DECISION_GUIDES.length >= 3);
  assert.ok(OFFICIAL_HELPLINES.length >= 5);
  assert.ok(LEGAL_DOCUMENT_TEMPLATES.length >= 5);
  assert.ok(FAQ_ITEMS.length >= 6);
  assert.equal(EDUCATIONAL_ARTICLES.length, 6);
  assert.ok(APP_HELP_GUIDE.length >= 4);
});

test('search index returns relevant matches across all sections', () => {
  const corpus = buildSearchCorpus();
  assert.ok(corpus.length >= 55);

  const chargebackResults = searchLegalContent(corpus, 'chargeback');
  assert.ok(chargebackResults.some((r) => r.id === 'def-chargeback'));

  const workplaceResults = searchLegalContent(corpus, 'salary', 'Complaint Category');
  assert.ok(workplaceResults.some((r) => r.id === 'cat-workplace'));

  const docResults = searchLegalContent(corpus, 'refund', 'Legal Document');
  assert.ok(docResults.length >= 1);

  const faqResults = searchLegalContent(corpus, 'lawyer', 'FAQ');
  assert.ok(faqResults.length >= 1);

  const articleResults = searchLegalContent(corpus, 'receipt', 'Legal Article');
  assert.ok(articleResults.some((r) => r.id === 'article-documents-and-proof'));
});

test('auth utilities validate registration and hash passwords deterministically', async () => {
  assert.equal(normalizeEmail(' User@Example.COM '), 'user@example.com');
  assert.ok(validateRegistration({ name: 'A', email: 'a@b.com', password: 'secret12' })); // name too short
  assert.ok(validateRegistration({ name: 'Aarav', email: 'bad-email', password: 'secret12' }));
  assert.ok(validateRegistration({ name: 'Aarav', email: 'a@b.com', password: 'short1' })); // too short
  assert.ok(validateRegistration({ name: 'Aarav', email: 'a@b.com', password: '12345678' })); // missing letter
  assert.equal(
    validateRegistration({ name: 'Aarav', email: 'a@b.com', password: 'password123' }),
    null
  );

  const h1 = await hashPassword('password123', 'salt1');
  const h2 = await hashPassword('password123', 'salt1');
  const h3 = await hashPassword('different1', 'salt1');
  assert.equal(h1, h2);
  assert.notEqual(h1, h3);
  assert.ok(h1.length >= 16);
});
