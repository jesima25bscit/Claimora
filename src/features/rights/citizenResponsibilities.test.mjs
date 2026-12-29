import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CITIZEN_RESPONSIBILITIES,
  CONSUMER_RESPONSIBILITIES,
  CONSUMER_RIGHTS,
  CITIZEN_RIGHTS,
} from '../../data/legalData.js';
import { buildSearchCorpus, searchLegalContent } from '../../utils/searchIndex.js';
import {
  CITIZEN_DUTY_GROUPS,
  filterCitizenResponsibilities,
  findCitizenResponsibility,
  getCitizenResponsibilityCounts,
  resolveRightsTab,
  resolveRightsTarget,
} from './rightsLogic.js';

const COLLECTIONS = {
  citizenRights: CITIZEN_RIGHTS,
  citizenResponsibilities: CITIZEN_RESPONSIBILITIES,
  consumerRights: CONSUMER_RIGHTS,
  consumerResponsibilities: CONSUMER_RESPONSIBILITIES,
};

test('citizen responsibilities dataset covers 12 plain-language duties with legacy IDs and fields preserved', () => {
  assert.equal(CITIZEN_RESPONSIBILITIES.length, 12);

  const ids = CITIZEN_RESPONSIBILITIES.map((d) => d.id);
  assert.equal(new Set(ids).size, CITIZEN_RESPONSIBILITIES.length);

  const legacyBase = {
    'cresp-law': {
      title: 'Respect Laws & Public Order',
      badge: 'Civic Duty',
    },
    'cresp-cyber': {
      title: 'Practice Cyber Hygiene & Protect Credentials',
      badge: 'Digital Duty',
    },
    'cresp-truth': {
      title: 'Report Accurate Facts Without Fabrication',
      badge: 'Civic Integrity',
    },
  };

  for (const [legacyId, base] of Object.entries(legacyBase)) {
    const entry = findCitizenResponsibility(CITIZEN_RESPONSIBILITIES, legacyId);
    assert.ok(entry, `Missing legacy citizen responsibility ID: ${legacyId}`);
    assert.equal(entry.title, base.title);
    assert.equal(entry.badge, base.badge);
    assert.ok(entry.summary && entry.details && entry.example && entry.actionTip);
  }

  const groupIds = new Set(CITIZEN_DUTY_GROUPS.map((g) => g.id));
  for (const duty of CITIZEN_RESPONSIBILITIES) {
    assert.ok(duty.title && duty.badge && duty.summary && duty.details, duty.id);
    assert.ok(duty.example && duty.actionTip, duty.id);
    assert.ok(groupIds.has(duty.group), `Unknown group on ${duty.id}`);
    assert.ok(typeof duty.kind === 'string' && duty.kind.length >= 5, duty.id);
    assert.ok(typeof duty.legalBasis === 'string' && duty.legalBasis.length >= 5, duty.id);
    assert.ok(typeof duty.appliesTo === 'string' && duty.appliesTo.length >= 5, duty.id);
    assert.ok(
      typeof duty.inSimpleWords === 'string' && duty.inSimpleWords.length >= 25,
      duty.id
    );
    assert.ok(
      duty.inSimpleWords.split(/\s+/).length <= 45,
      `inSimpleWords too long on ${duty.id}`
    );
    assert.ok(
      typeof duty.consequenceIfIgnored === 'string' &&
        duty.consequenceIfIgnored.length >= 25,
      duty.id
    );
    assert.ok(Array.isArray(duty.keyPoints) && duty.keyPoints.length >= 3, duty.id);
    assert.ok(
      duty.keyPoints.every((p) => typeof p === 'string' && p.length >= 10),
      duty.id
    );

    const blob = JSON.stringify(duty);
    assert.ok(!blob.includes('undefined'), `Undefined field on ${duty.id}`);
    assert.ok(!blob.includes('\uFFFD'), `Replacement character on ${duty.id}`);
  }
});

test('getCitizenResponsibilityCounts partitions all 12 duties across non-empty groups', () => {
  const counts = getCitizenResponsibilityCounts(CITIZEN_RESPONSIBILITIES);
  assert.equal(counts.all, 12);

  let sum = 0;
  for (const group of CITIZEN_DUTY_GROUPS) {
    if (group.id === 'all') continue;
    assert.ok(counts[group.id] >= 2, `Group ${group.id} has fewer than 2 duties`);
    sum += counts[group.id];
  }
  assert.equal(sum, 12);
  assert.deepEqual(getCitizenResponsibilityCounts(null).all, 0);
});

test('filterCitizenResponsibilities filters by group and plain query case-insensitively', () => {
  assert.equal(filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES).length, 12);
  assert.equal(
    filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, { query: '   ' }).length,
    12
  );
  assert.equal(
    filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, {
      group: 'nonexistent-group',
    }).length,
    12
  );

  const taxGroup = filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, {
    group: 'tax-honesty',
  });
  assert.equal(taxGroup.length, 2);
  assert.ok(taxGroup.every((d) => d.group === 'tax-honesty'));

  assert.ok(
    filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, { query: 'HELMET' }).some(
      (d) => d.id === 'cresp-road-safety'
    )
  );
  assert.ok(
    filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, {
      query: 'pocso',
    }).some((d) => d.id === 'cresp-report-offences')
  );
  assert.ok(
    filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, {
      query: '7 days',
    }).some((d) => d.id === 'cresp-bribery')
  );

  assert.deepEqual(
    filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, {
      query: 'helmet',
      group: 'constitution',
    }),
    []
  );

  assert.equal(
    filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, { query: null }).length,
    12
  );
  assert.equal(findCitizenResponsibility(CITIZEN_RESPONSIBILITIES, 'nope'), null);
  assert.equal(findCitizenResponsibility(CITIZEN_RESPONSIBILITIES, null), null);
});

test('resolveRightsTab and resolveRightsTarget route tabs and item deep-links accurately', () => {
  assert.equal(resolveRightsTab('citizen-responsibilities'), 'citizen-responsibilities');
  assert.equal(resolveRightsTab('responsibilities'), 'responsibilities');
  assert.equal(resolveRightsTab('cit-resp-missing'), 'citizen-rights');
  assert.equal(resolveRightsTab(null), 'citizen-rights');

  assert.deepEqual(resolveRightsTarget('citizen-responsibilities', COLLECTIONS), {
    tab: 'citizen-responsibilities',
    focusId: null,
  });
  assert.deepEqual(resolveRightsTarget('cresp-taxes', COLLECTIONS), {
    tab: 'citizen-responsibilities',
    focusId: 'cresp-taxes',
  });
  assert.deepEqual(resolveRightsTarget('cresp-cyber', COLLECTIONS), {
    tab: 'citizen-responsibilities',
    focusId: 'cresp-cyber',
  });
  assert.deepEqual(resolveRightsTarget('resp-proof', COLLECTIONS), {
    tab: 'responsibilities',
    focusId: 'resp-proof',
  });
  assert.deepEqual(resolveRightsTarget('right-safety', COLLECTIONS), {
    tab: 'consumer-rights',
    focusId: 'right-safety',
  });
  assert.deepEqual(resolveRightsTarget('cit-equality', COLLECTIONS), {
    tab: 'citizen-rights',
    focusId: 'cit-equality',
  });
  assert.equal(resolveRightsTarget('does-not-exist', COLLECTIONS), null);
  assert.equal(resolveRightsTarget('', COLLECTIONS), null);
  assert.equal(resolveRightsTarget(null), null);
});

test('search index covers all citizen responsibilities with plain-language fields and no undefined text', () => {
  const corpus = buildSearchCorpus();
  const respEntries = corpus.filter((c) => c.type === 'Responsibility');

  assert.equal(
    respEntries.length,
    CITIZEN_RESPONSIBILITIES.length + CONSUMER_RESPONSIBILITIES.length
  );
  for (const entry of respEntries) {
    assert.equal(entry.view, 'rights');
    assert.ok(!entry.searchText.includes('undefined'), entry.id);
    assert.ok(!entry.searchText.includes('\uFFFD'), entry.id);
  }

  assert.ok(
    searchLegalContent(corpus, 'mandatory reporting', 'Responsibility').some(
      (r) => r.id === 'cresp-report-offences'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'helmet', 'Responsibility').some(
      (r) => r.id === 'cresp-road-safety'
    )
  );
  const citizenDutyMatches = searchLegalContent(
    corpus,
    'citizen responsibility',
    'Responsibility'
  );
  for (const item of CITIZEN_RESPONSIBILITIES) {
    assert.ok(
      citizenDutyMatches.some((r) => r.id === item.id),
      `Missing global search match for ${item.id}`
    );
  }
});
