import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_ROUTES,
} from '../../data/legalData.js';
import { buildSearchCorpus, searchLegalContent } from '../../utils/searchIndex.js';
import {
  CATEGORY_GROUPS,
  FEATURED_CATEGORY_IDS,
  getFeaturedCategories,
  findComplaintCategory,
  getCategoryGroupLabel,
  getCategoryGroupCounts,
  filterComplaintCategories,
} from './categoryLogic.js';

const ALLOWED_CATEGORY_HOSTS = new Set([
  'consumerhelpline.gov.in',
  'e-jagriti.gov.in',
  'cybercrime.gov.in',
  'pgportal.gov.in',
  'rtionline.gov.in',
  'www.labour.gov.in',
]);

test('complaint categories include core consumer, cybercrime, public services and workplace areas', () => {
  assert.equal(COMPLAINT_CATEGORIES.length, 8);
  assert.equal(new Set(COMPLAINT_CATEGORIES.map((c) => c.id)).size, 8);
  assert.deepEqual(
    COMPLAINT_CATEGORIES.slice(0, 4).map((c) => c.id),
    ['cat-consumer', 'cat-cybercrime', 'cat-public', 'cat-workplace']
  );

  assert.deepEqual(
    CATEGORY_GROUPS.map((g) => g.id),
    ['consumer', 'cybercrime', 'public', 'workplace']
  );
  assert.deepEqual(FEATURED_CATEGORY_IDS, [
    'cat-consumer',
    'cat-cybercrime',
    'cat-public',
    'cat-workplace',
  ]);

  const groupIds = new Set(CATEGORY_GROUPS.map((g) => g.id));
  const routeIds = new Set(COMPLAINT_ROUTES.map((r) => r.id));

  for (const cat of COMPLAINT_CATEGORIES) {
    assert.ok(cat.name.length >= 5 && cat.shortLabel.length >= 3);
    assert.ok(cat.severity.length >= 5 && cat.color.length >= 4);
    assert.ok(cat.summary.length >= 40);
    for (const key of ['warningSigns', 'immediateActions', 'evidenceNeeded', 'typicalRemedies']) {
      assert.ok(Array.isArray(cat[key]) && cat[key].length >= 2, `${cat.id} missing ${key}`);
    }

    assert.ok(groupIds.has(cat.group), `${cat.id} invalid group ${cat.group}`);
    assert.ok(routeIds.has(cat.recommendedRouteId), `${cat.id} invalid route ${cat.recommendedRouteId}`);
    assert.ok(cat.inSimpleWords.length >= 40);
    assert.ok(cat.inSimpleWords.trim().split(/\s+/).length <= 45);
    assert.ok(Array.isArray(cat.examples) && cat.examples.length >= 4);
    assert.ok(cat.timeLimit.length >= 30);
    assert.ok(Array.isArray(cat.whereToFile) && cat.whereToFile.length >= 2);
    cat.whereToFile.forEach((w) => {
      assert.ok(w.name.length >= 5 && w.detail.length >= 20);
      if (w.website) {
        const u = new URL(w.website);
        assert.equal(u.protocol, 'https:');
        assert.ok(ALLOWED_CATEGORY_HOSTS.has(u.hostname), `Unexpected URL host: ${u.hostname}`);
      }
    });
  }

  assert.equal(findComplaintCategory(COMPLAINT_CATEGORIES, 'cat-consumer').name, 'Consumer Complaints');
  assert.equal(findComplaintCategory(COMPLAINT_CATEGORIES, 'cat-cybercrime').shortLabel, 'Cybercrime');
  assert.equal(findComplaintCategory(COMPLAINT_CATEGORIES, 'cat-public').group, 'public');
  assert.equal(findComplaintCategory(COMPLAINT_CATEGORIES, 'cat-workplace').group, 'workplace');

  const serialized = JSON.stringify(COMPLAINT_CATEGORIES);
  assert.ok(!serialized.includes('undefined'));
  assert.ok(!serialized.includes('\uFFFD'));
});

test('getFeaturedCategories and findComplaintCategory handle order and null inputs', () => {
  assert.deepEqual(
    getFeaturedCategories(COMPLAINT_CATEGORIES).map((c) => c.id),
    FEATURED_CATEGORY_IDS
  );
  assert.deepEqual(
    getFeaturedCategories([COMPLAINT_CATEGORIES[3], COMPLAINT_CATEGORIES[0]]).map((c) => c.id),
    ['cat-consumer', 'cat-workplace']
  );
  assert.deepEqual(getFeaturedCategories(null), []);
  assert.deepEqual(getFeaturedCategories([]), []);

  assert.equal(findComplaintCategory(COMPLAINT_CATEGORIES, 'missing'), null);
  assert.equal(findComplaintCategory(COMPLAINT_CATEGORIES, null), null);
  assert.equal(findComplaintCategory(null, 'cat-consumer'), null);
});

test('group counts and labels cover all four groups and total 8', () => {
  const counts = getCategoryGroupCounts(COMPLAINT_CATEGORIES);
  assert.deepEqual(counts, {
    all: 8,
    consumer: 4,
    cybercrime: 2,
    public: 1,
    workplace: 1,
  });
  assert.deepEqual(getCategoryGroupCounts([]), {
    all: 0,
    consumer: 0,
    cybercrime: 0,
    public: 0,
    workplace: 0,
  });
  assert.deepEqual(getCategoryGroupCounts(null), {
    all: 0,
    consumer: 0,
    cybercrime: 0,
    public: 0,
    workplace: 0,
  });

  assert.equal(getCategoryGroupLabel('consumer'), 'Consumer');
  assert.equal(getCategoryGroupLabel('cybercrime'), 'Cybercrime');
  assert.equal(getCategoryGroupLabel('public'), 'Public Services');
  assert.equal(getCategoryGroupLabel('workplace'), 'Workplace');
  assert.equal(getCategoryGroupLabel('other'), 'Complaint Category');
});

test('filterComplaintCategories filters by group, plain query, and combined inputs', () => {
  assert.equal(filterComplaintCategories(COMPLAINT_CATEGORIES).length, 8);
  assert.equal(filterComplaintCategories(COMPLAINT_CATEGORIES, { group: 'consumer' }).length, 4);
  assert.equal(filterComplaintCategories(COMPLAINT_CATEGORIES, { group: 'cybercrime' }).length, 2);
  assert.equal(filterComplaintCategories(COMPLAINT_CATEGORIES, { group: 'public' }).length, 1);
  assert.equal(filterComplaintCategories(COMPLAINT_CATEGORIES, { group: 'workplace' }).length, 1);

  const upiMatches = filterComplaintCategories(COMPLAINT_CATEGORIES, { query: '  UPI  ' });
  assert.ok(upiMatches.some((c) => c.id === 'cat-cybercrime'));

  assert.ok(
    filterComplaintCategories(COMPLAINT_CATEGORIES, { query: 'ration card' }).some(
      (c) => c.id === 'cat-cybercrime' || c.id === 'cat-public'
    )
  );
  assert.ok(
    filterComplaintCategories(COMPLAINT_CATEGORIES, { query: 'ration card' }).some(
      (c) => c.id === 'cat-public'
    )
  );
  assert.ok(
    filterComplaintCategories(COMPLAINT_CATEGORIES, { group: 'workplace', query: 'relieving' }).some(
      (c) => c.id === 'cat-workplace'
    )
  );
  assert.deepEqual(
    filterComplaintCategories(COMPLAINT_CATEGORIES, { group: 'public', query: 'provident fund' }),
    []
  );
  assert.deepEqual(
    filterComplaintCategories(COMPLAINT_CATEGORIES, { query: 'zzzz-no-such-category-9999' }),
    []
  );
  assert.deepEqual(filterComplaintCategories(null), []);
});

test('enriched category fields are indexed in search with stable type count and category size', () => {
  const corpus = buildSearchCorpus();
  assert.equal(corpus.length, 135);
  assert.equal(new Set(corpus.map((c) => c.type)).size, 12);
  assert.equal(corpus.filter((c) => c.type === 'Complaint Category').length, 8);

  const catEntries = corpus.filter((c) => c.type === 'Complaint Category');
  assert.ok(
    catEntries.every(
      (c) => c.view === 'categories' && !c.searchText.includes('undefined') && !c.searchText.includes('\uFFFD')
    )
  );

  assert.ok(
    searchLegalContent(corpus, 'rti online', 'Complaint Category').some(
      (r) => r.id === 'cat-public'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'notar', 'Complaint Category').some(
      (r) => r.id === 'cat-consumer'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'labour.gov.in', 'Complaint Category').some(
      (r) => r.id === 'cat-workplace'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'salary', 'Complaint Category').some(
      (r) => r.id === 'cat-workplace'
    )
  );
});
