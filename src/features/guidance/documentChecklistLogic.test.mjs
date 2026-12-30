import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPLAINT_DOCUMENT_CHECKLIST } from '../../data/legalData.js';
import { buildSearchCorpus, searchLegalContent } from '../../utils/searchIndex.js';
import {
  DOCUMENT_CHECKLIST_FILTERS,
  findDocumentChecklistGroup,
  findDocumentChecklistItem,
  findDocumentChecklistMatch,
  getDocumentChecklistIds,
  getDocumentChecklistProgress,
  getDocumentChecklistGroupProgress,
  getDocumentChecklistFilterCounts,
  filterDocumentChecklistGroups,
  buildDocumentChecklistText,
} from './documentChecklistLogic.js';
import {
  resolveGuidanceTarget,
  getGuidanceItemHistoryInfo,
} from './guidanceLogic.js';

function flattenItems(groups) {
  return groups.flatMap((g) => g.items);
}

test('document checklist has 8 complete groups and 24 uniquely identified documents', () => {
  assert.equal(COMPLAINT_DOCUMENT_CHECKLIST.length, 8);
  assert.deepEqual(DOCUMENT_CHECKLIST_FILTERS, ['all', 'essential', 'remaining']);

  const groupIds = COMPLAINT_DOCUMENT_CHECKLIST.map((g) => g.id);
  assert.equal(new Set(groupIds).size, 8);
  groupIds.forEach((id) => assert.ok(id.startsWith('docgroup-')));

  for (const group of COMPLAINT_DOCUMENT_CHECKLIST) {
    assert.ok(group.category.length >= 10);
    assert.ok(group.shortLabel.length >= 4);
    assert.ok(group.whyItMatters.length >= 30);
    assert.ok(Array.isArray(group.items) && group.items.length === 3);
  }

  const items = COMPLAINT_DOCUMENT_CHECKLIST.flatMap((g) => g.items);
  assert.equal(items.length, 24);
  const itemIds = items.map((it) => it.id);
  assert.equal(new Set(itemIds).size, 24);
  itemIds.forEach((id) => {
    assert.ok(id.startsWith('doc-'));
    assert.ok(!id.startsWith('req-'));
    assert.ok(!groupIds.includes(id));
  });

  let essentialCount = 0;
  for (const item of items) {
    assert.ok(item.title.length >= 10);
    assert.ok(item.detail.length >= 20);
    assert.ok(item.format.length >= 10);
    assert.equal(typeof item.essential, 'boolean');
    if (item.essential) essentialCount += 1;
  }
  assert.equal(essentialCount, 7);
  assert.equal(getDocumentChecklistIds(COMPLAINT_DOCUMENT_CHECKLIST).length, 24);

  const serialized = JSON.stringify(COMPLAINT_DOCUMENT_CHECKLIST);
  assert.ok(!serialized.includes('undefined'));
  assert.ok(!serialized.includes('\uFFFD'));
});

test('progress helpers count checked items safely and ignore unrelated prepChecks keys', () => {
  assert.deepEqual(getDocumentChecklistProgress([], []), {
    completed: 0,
    total: 0,
    percent: 0,
  });
  assert.deepEqual(getDocumentChecklistProgress(COMPLAINT_DOCUMENT_CHECKLIST, []), {
    completed: 0,
    total: 24,
    percent: 0,
  });

  assert.deepEqual(
    getDocumentChecklistProgress(COMPLAINT_DOCUMENT_CHECKLIST, [
      'doc-id-card',
      'doc-tax-invoice',
      'req-evidence-0',
      'unknown-key',
      'doc-id-card',
      null,
    ]),
    { completed: 2, total: 24, percent: 8 }
  );

  assert.deepEqual(
    getDocumentChecklistGroupProgress(
      COMPLAINT_DOCUMENT_CHECKLIST[0],
      ['doc-id-card']
    ),
    { completed: 1, total: 3, percent: 33 }
  );
  assert.deepEqual(getDocumentChecklistGroupProgress(null, ['doc-id-card']), {
    completed: 0,
    total: 0,
    percent: 0,
  });
  assert.deepEqual(getDocumentChecklistProgress(null, null), {
    completed: 0,
    total: 0,
    percent: 0,
  });
});

test('filters support all, essential, remaining, keyword query, and unknown filter fallback', () => {
  const essentialGroups = filterDocumentChecklistGroups(COMPLAINT_DOCUMENT_CHECKLIST, {
    filter: 'essential',
  });
  assert.ok(essentialGroups.every((g) => g.items.every((it) => it.essential === true)));
  assert.equal(flattenItems(essentialGroups).length, 7);

  const checked = ['doc-id-card', 'doc-tax-invoice'];
  const remainingGroups = filterDocumentChecklistGroups(COMPLAINT_DOCUMENT_CHECKLIST, {
    filter: 'remaining',
    checkedKeys: checked,
  });
  assert.ok(remainingGroups.length > 0 && remainingGroups.every((g) => g.items.length > 0));
  const remainingIds = flattenItems(remainingGroups).map((it) => it.id);
  assert.equal(remainingIds.length, 22);
  assert.ok(!remainingIds.includes('doc-id-card') && !remainingIds.includes('doc-tax-invoice'));

  const salaryMatches = filterDocumentChecklistGroups(COMPLAINT_DOCUMENT_CHECKLIST, {
    query: '  SALARY SLIP  ',
  });
  assert.equal(salaryMatches.length, 1);
  assert.equal(salaryMatches[0].id, 'docgroup-employment');
  assert.ok(salaryMatches[0].items.some((it) => it.id === 'doc-salary-slips'));

  assert.equal(
    filterDocumentChecklistGroups(COMPLAINT_DOCUMENT_CHECKLIST, { filter: 'not-a-filter' })
      .length,
    8
  );
  assert.deepEqual(filterDocumentChecklistGroups(null), []);
  assert.deepEqual(
    filterDocumentChecklistGroups(COMPLAINT_DOCUMENT_CHECKLIST, { query: 'zz-no-such-doc-9999' }),
    []
  );
});

test('filter counts and lookup helpers return expected shapes and null on misses', () => {
  assert.deepEqual(
    getDocumentChecklistFilterCounts(COMPLAINT_DOCUMENT_CHECKLIST, ['doc-id-card']),
    { all: 24, essential: 7, remaining: 23 }
  );
  assert.deepEqual(getDocumentChecklistFilterCounts(null, null), {
    all: 0,
    essential: 0,
    remaining: 0,
  });

  assert.equal(
    findDocumentChecklistGroup(COMPLAINT_DOCUMENT_CHECKLIST, 'docgroup-bills').shortLabel,
    'Bills & Payments'
  );
  assert.equal(findDocumentChecklistGroup(COMPLAINT_DOCUMENT_CHECKLIST, 'missing'), null);
  assert.equal(findDocumentChecklistGroup(null, 'docgroup-bills'), null);

  assert.equal(
    findDocumentChecklistItem(COMPLAINT_DOCUMENT_CHECKLIST, 'doc-fir-cyber-ack').id,
    'doc-fir-cyber-ack'
  );
  assert.equal(findDocumentChecklistItem(COMPLAINT_DOCUMENT_CHECKLIST, 'nope'), null);

  const groupMatch = findDocumentChecklistMatch(COMPLAINT_DOCUMENT_CHECKLIST, 'docgroup-identity');
  assert.equal(groupMatch.group.id, 'docgroup-identity');
  assert.equal(groupMatch.item, null);

  const itemMatch = findDocumentChecklistMatch(COMPLAINT_DOCUMENT_CHECKLIST, 'doc-warranty-card');
  assert.equal(itemMatch.group.id, 'docgroup-warranty-repair');
  assert.equal(itemMatch.item.id, 'doc-warranty-card');
  assert.equal(findDocumentChecklistMatch(COMPLAINT_DOCUMENT_CHECKLIST, ''), null);
  assert.equal(findDocumentChecklistMatch(null, 'doc-id-card'), null);
});

test('guidance target resolution and history info route document groups and items to prep', () => {
  const collections = { documentChecklist: COMPLAINT_DOCUMENT_CHECKLIST };

  assert.deepEqual(resolveGuidanceTarget('docgroup-bills', collections), {
    tab: 'prep',
    focusId: 'docgroup-bills',
  });
  assert.deepEqual(resolveGuidanceTarget('  doc-salary-slips  ', collections), {
    tab: 'prep',
    focusId: 'doc-salary-slips',
  });
  assert.equal(resolveGuidanceTarget('doc-not-real', collections), null);
  assert.equal(resolveGuidanceTarget('docgroup-bills', {}), null);

  assert.deepEqual(getGuidanceItemHistoryInfo('docgroup-bills', collections), {
    title: 'Bills, Orders & Payment Proof',
    type: 'Required Document',
  });
  assert.deepEqual(getGuidanceItemHistoryInfo('doc-tax-invoice', collections), {
    title: 'Tax Invoice, Bill, or Cash Memo',
    type: 'Required Document',
  });
  assert.equal(getGuidanceItemHistoryInfo('doc-not-real', collections), null);
});

test('search corpus indexes document checklist groups under Required Document and text export works', () => {
  const corpus = buildSearchCorpus();
  assert.equal(corpus.length, 151);
  assert.equal(new Set(corpus.map((c) => c.type)).size, 13);

  const reqDocEntries = corpus.filter((c) => c.type === 'Required Document');
  assert.equal(reqDocEntries.length, 13);

  const groupIds = COMPLAINT_DOCUMENT_CHECKLIST.map((g) => g.id);
  const docGroupEntries = reqDocEntries.filter((c) => groupIds.includes(c.id));
  assert.equal(docGroupEntries.length, 8);
  assert.ok(
    docGroupEntries.every(
      (c) =>
        c.view === 'guidance' &&
        !c.searchText.includes('undefined') &&
        !c.searchText.includes('\uFFFD')
    )
  );

  assert.ok(
    searchLegalContent(corpus, 'utr', 'Required Document').some(
      (r) => r.id === 'docgroup-bills'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'salary', 'Required Document').some(
      (r) => r.id === 'docgroup-employment'
    )
  );

  const text = buildDocumentChecklistText(COMPLAINT_DOCUMENT_CHECKLIST, ['doc-id-card']);
  assert.ok(text.startsWith('COMMONLY REQUIRED DOCUMENTS CHECKLIST'));
  assert.ok(text.includes('Documents ready: 1/24 (4%)'));
  assert.ok(text.includes('[x] Government Photo ID'));
  assert.ok(text.includes('[ ] Tax Invoice'));
  assert.ok(!text.includes('undefined'));
  assert.ok(!text.includes('\uFFFD'));

  const emptyText = buildDocumentChecklistText(null, null);
  assert.ok(emptyText.includes('Documents ready: 0/0 (0%)'));
});
