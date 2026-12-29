import test from 'node:test';
import assert from 'node:assert/strict';
import { CITIZEN_RIGHTS } from '../../data/legalData.js';
import { buildSearchCorpus, searchLegalContent } from '../../utils/searchIndex.js';
import {
  CITIZEN_RIGHT_GROUPS,
  filterCitizenRights,
  findCitizenRight,
  getCitizenRightCounts,
  resolveRightsTab,
} from './rightsLogic.js';

test('citizen rights dataset covers 12 basic rights with complete plain-language fields and legacy IDs preserved', () => {
  assert.equal(CITIZEN_RIGHTS.length, 12);

  const ids = CITIZEN_RIGHTS.map((r) => r.id);
  assert.equal(new Set(ids).size, CITIZEN_RIGHTS.length);

  for (const legacyId of [
    'cit-equality',
    'cit-rti',
    'cit-fair-hearing',
    'cit-digital-privacy',
  ]) {
    assert.ok(ids.includes(legacyId), `Missing legacy citizen right ID: ${legacyId}`);
  }

  const groupIds = new Set(CITIZEN_RIGHT_GROUPS.map((g) => g.id));
  for (const right of CITIZEN_RIGHTS) {
    assert.ok(right.title && right.summary && right.details, right.id);
    assert.ok(right.example && right.actionTip, right.id);
    assert.ok(groupIds.has(right.group), `Unknown group on ${right.id}`);
    assert.ok(typeof right.legalBasis === 'string' && right.legalBasis.length >= 5, right.id);
    assert.ok(typeof right.appliesTo === 'string' && right.appliesTo.length >= 5, right.id);
    assert.ok(typeof right.whereToSeekHelp === 'string' && right.whereToSeekHelp.length >= 10, right.id);
    assert.ok(typeof right.inSimpleWords === 'string' && right.inSimpleWords.length >= 30, right.id);
    assert.ok(
      right.inSimpleWords.split(/\s+/).length <= 42,
      `inSimpleWords too long for plain reading on ${right.id}`
    );
    assert.ok(Array.isArray(right.keyPoints) && right.keyPoints.length >= 3, right.id);
    assert.ok(right.keyPoints.every((p) => typeof p === 'string' && p.length >= 10), right.id);

    const blob = JSON.stringify(right);
    assert.ok(!blob.includes('undefined'), `Undefined field on ${right.id}`);
    assert.ok(!blob.includes('\uFFFD'), `Replacement character on ${right.id}`);
  }

  const counts = getCitizenRightCounts(CITIZEN_RIGHTS);
  assert.equal(counts.all, 12);
  let sum = 0;
  for (const g of CITIZEN_RIGHT_GROUPS) {
    if (g.id === 'all') continue;
    assert.ok(counts[g.id] >= 1, `Group ${g.id} has no rights`);
    sum += counts[g.id];
  }
  assert.equal(sum, 12);
});

test('filterCitizenRights filters by group, plain query, and combined filters case-insensitively', () => {
  assert.equal(filterCitizenRights(CITIZEN_RIGHTS).length, 12);
  assert.equal(filterCitizenRights(CITIZEN_RIGHTS, { query: '   ' }).length, 12);

  const freedom = filterCitizenRights(CITIZEN_RIGHTS, { group: 'freedom' });
  assert.ok(freedom.length > 0);
  assert.ok(freedom.every((r) => r.group === 'freedom'));

  const arrest = filterCitizenRights(CITIZEN_RIGHTS, { query: 'ARREST' });
  assert.ok(arrest.some((r) => r.id === 'cit-arrest-protection'));

  const art21 = filterCitizenRights(CITIZEN_RIGHTS, { query: 'article 21' });
  assert.ok(art21.some((r) => r.id === 'cit-life-liberty'));

  const combined = filterCitizenRights(CITIZEN_RIGHTS, {
    query: 'magistrate',
    group: 'safety',
  });
  assert.ok(combined.length >= 1);
  assert.ok(combined.every((r) => r.group === 'safety'));

  assert.deepEqual(
    filterCitizenRights(CITIZEN_RIGHTS, {
      query: 'magistrate',
      group: 'knowledge',
    }),
    []
  );

  assert.equal(
    filterCitizenRights(CITIZEN_RIGHTS, { group: 'nonexistent-group' }).length,
    12
  );
});

test('resolveRightsTab and findCitizenRight handle deep-link targets and fallbacks safely', () => {
  assert.equal(resolveRightsTab('cit-arrest-protection'), 'citizen-rights');
  assert.equal(resolveRightsTab('cit-education'), 'citizen-rights');
  assert.equal(resolveRightsTab('citizen-rights'), 'citizen-rights');
  assert.equal(resolveRightsTab('consumer-rights'), 'consumer-rights');
  assert.equal(resolveRightsTab('responsibilities'), 'responsibilities');
  assert.equal(resolveRightsTab(null), 'citizen-rights');
  assert.equal(resolveRightsTab(''), 'citizen-rights');
  assert.equal(resolveRightsTab('unknown-tab'), 'citizen-rights');

  assert.equal(findCitizenRight(CITIZEN_RIGHTS, 'cit-rti')?.id, 'cit-rti');
  assert.equal(findCitizenRight(CITIZEN_RIGHTS, 'cit-missing'), null);
  assert.equal(findCitizenRight(CITIZEN_RIGHTS, ''), null);
});

test('search index indexes all plain-language citizen rights without undefined text', () => {
  const corpus = buildSearchCorpus();
  const rightEntries = corpus.filter((c) => c.type === 'Citizen Right');

  assert.equal(rightEntries.length, 12);
  for (const entry of rightEntries) {
    assert.equal(entry.view, 'rights');
    assert.ok(!entry.searchText.includes('undefined'), entry.id);
  }

  assert.ok(
    searchLegalContent(corpus, 'unlawful arrest', 'Citizen Right').some(
      (r) => r.id === 'cit-arrest-protection'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'compulsory education', 'Citizen Right').some(
      (r) => r.id === 'cit-education'
    )
  );
  assert.ok(searchLegalContent(corpus, '15100', 'Citizen Right').length >= 1);
});
