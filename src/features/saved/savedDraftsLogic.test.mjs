import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SAVED_DRAFT_SORT_OPTIONS,
  SAVED_DRAFT_DETAIL_FIELDS,
  savedDraftSearchText,
  filterSavedDrafts,
  sortSavedDrafts,
  filterAndSortSavedDrafts,
  getSavedDraftDetails,
  formatSavedDraftText,
} from './savedDraftsLogic.js';

const DRAFTS = [
  {
    id: 'draft_1',
    savedAt: '2026-12-20T10:00:00.000Z',
    complainantName: 'Aarav Sharma',
    category: 'Cybercrime & Digital Abuse',
    subject: 'UPI fraud of Rs 10,000',
    sellerName: 'Unknown Merchant',
    orderRef: 'UTR123456789',
    purchaseDate: '2026-12-20',
    amount: 'Rs 10,000',
    issueSummary: 'Money was debited after a phishing link.',
    remedySought: 'Refund of stolen amount',
  },
  {
    id: 'draft_2',
    savedAt: '2026-12-28T15:30:00.000Z',
    complainantName: 'Priya Nair',
    category: 'Defective Product',
    subject: 'Laptop overheating and refund delay',
    sellerName: 'ElectroMart Pvt. Ltd.',
    orderRef: 'INV-2026-9941',
    purchaseDate: '2026-11-05',
    amount: 'Rs 45,000',
    issueSummary: 'Laptop overheats within 10 minutes of use.',
    remedySought: 'Full refund to original payment method',
  },
  {
    id: 'draft_3',
    savedAt: 'not-a-date',
    complainantName: 'Ravi Kumar',
    category: 'Public Services',
    subject: 'Water bill overcharging',
    sellerName: '',
    orderRef: '',
    purchaseDate: '',
    amount: '',
    issueSummary: 'Bill twice the metered consumption.',
    remedySought: 'Corrected bill',
  },
];

test('saved draft config covers all stored complaint fields and two date sort options', () => {
  assert.deepEqual(
    SAVED_DRAFT_SORT_OPTIONS.map((o) => o.id),
    ['newest', 'oldest']
  );
  assert.deepEqual(
    SAVED_DRAFT_DETAIL_FIELDS.map((f) => f.key),
    [
      'complainantName',
      'category',
      'subject',
      'sellerName',
      'orderRef',
      'purchaseDate',
      'amount',
      'issueSummary',
      'remedySought',
    ]
  );
});

test('filterSavedDrafts searches all fields case-insensitively and handles blank queries', () => {
  assert.equal(filterSavedDrafts(DRAFTS, '').length, 3);
  assert.equal(filterSavedDrafts(DRAFTS, '   ').length, 3);
  assert.deepEqual(filterSavedDrafts(null, 'laptop'), []);

  const hits = filterSavedDrafts(DRAFTS, '  utr123456789  ');
  assert.deepEqual(hits.map((d) => d.id), ['draft_1']);

  assert.equal(filterSavedDrafts(DRAFTS, 'ELECTROMART')[0].id, 'draft_2');
  assert.equal(filterSavedDrafts(DRAFTS, 'refund')[0].id, 'draft_1');
  assert.equal(filterSavedDrafts(DRAFTS, 'overcharging')[0].id, 'draft_3');
  assert.deepEqual(filterSavedDrafts(DRAFTS, 'no-such-term'), []);
  assert.ok(savedDraftSearchText({ subject: 'UPI Fraud' }).includes('upi fraud'));
});

test('sortSavedDrafts orders by savedAt descending or ascending and puts invalid dates last', () => {
  const newest = sortSavedDrafts(DRAFTS, 'newest');
  assert.deepEqual(newest.map((d) => d.id), ['draft_2', 'draft_1', 'draft_3']);

  const oldest = sortSavedDrafts(DRAFTS, 'oldest');
  assert.deepEqual(oldest.map((d) => d.id), ['draft_1', 'draft_2', 'draft_3']);

  assert.deepEqual(sortSavedDrafts(DRAFTS, 'unknown').map((d) => d.id), [
    'draft_2',
    'draft_1',
    'draft_3',
  ]);
  assert.deepEqual(DRAFTS.map((d) => d.id), ['draft_1', 'draft_2', 'draft_3']);
});

test('filterAndSortSavedDrafts combines search and date ordering', () => {
  const res = filterAndSortSavedDrafts(DRAFTS, {
    query: 'refund',
    sort: 'oldest',
  });
  assert.deepEqual(res.map((d) => d.id), ['draft_1', 'draft_2']);

  assert.deepEqual(
    filterAndSortSavedDrafts(DRAFTS, { query: 'refund', sort: 'newest' }).map(
      (d) => d.id
    ),
    ['draft_2', 'draft_1']
  );
});

test('getSavedDraftDetails and formatSavedDraftText use safe placeholders without undefined', () => {
  const details = getSavedDraftDetails(DRAFTS[2]);
  assert.equal(details.length, 9);
  assert.equal(details.find((f) => f.key === 'sellerName').value, 'Not provided');
  assert.equal(details.find((f) => f.key === 'sellerName').filled, false);
  assert.equal(details.find((f) => f.key === 'subject').value, 'Water bill overcharging');

  const text = formatSavedDraftText(DRAFTS[1]);
  assert.ok(text.startsWith('SAVED COMPLAINT DRAFT (Claimora)'));
  assert.ok(text.includes('2. Category: Defective Product'));
  assert.ok(text.includes('5. Order / Docket / UTR ID: INV-2026-9941'));
  assert.ok(text.includes('9. Relief / Remedy Sought: Full refund to original payment method'));

  for (const input of [null, undefined, {}]) {
    const safe = formatSavedDraftText(input);
    assert.equal(typeof safe, 'string');
    assert.ok(!safe.includes('undefined'));
    assert.ok(!safe.includes('null'));
  }
});
