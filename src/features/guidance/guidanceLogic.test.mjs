import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPLAINT_PREPARATION_GUIDE,
  COMPLAINT_ROUTES,
  COMPLAINT_LETTER_PARTS,
  COMPLAINT_LETTER_TEMPLATE,
  COMPLAINT_STEPS,
  REQUIRED_INFORMATION,
  COMPLAINT_CATEGORIES,
  OFFICIAL_HELPLINES,
} from '../../data/legalData.js';
import { buildSearchCorpus, searchLegalContent } from '../../utils/searchIndex.js';
import {
  GUIDANCE_TABS,
  resolveGuidanceTab,
  resolveGuidanceTarget,
  findGuideWalkthroughStep,
  findComplaintRoute,
  getGuidePreparationProgress,
  getGuidanceItemHistoryInfo,
} from './guidanceLogic.js';

const COLLECTIONS = {
  steps: COMPLAINT_STEPS,
  requiredInfo: REQUIRED_INFORMATION,
  walkthrough: COMPLAINT_PREPARATION_GUIDE,
  routes: COMPLAINT_ROUTES,
};

const ALLOWED_GUIDE_HOSTS = new Set([
  'consumerhelpline.gov.in',
  'cybercrime.gov.in',
  'cms.rbi.org.in',
  'e-jagriti.gov.in',
  'pgportal.gov.in',
]);

test('guide datasets are complete, plain-language, and free of broken tokens', () => {
  assert.equal(COMPLAINT_PREPARATION_GUIDE.length, 7);
  assert.equal(new Set(COMPLAINT_PREPARATION_GUIDE.map((s) => s.id)).size, 7);

  COMPLAINT_PREPARATION_GUIDE.forEach((step, idx) => {
    assert.equal(step.id, `guide-step-${idx + 1}`);
    assert.equal(step.number, idx + 1);
    assert.ok(step.title.length >= 10);
    assert.ok(step.duration.length >= 3);
    assert.ok(step.inSimpleWords.length >= 40);
    assert.ok(step.inSimpleWords.trim().split(/\s+/).length <= 45);
    assert.ok(Array.isArray(step.actions) && step.actions.length >= 4);
    step.actions.forEach((a) => assert.ok(a.length >= 20));
    assert.ok(step.avoidMistake.length >= 25);
    assert.ok(step.output.length >= 20);
    assert.ok(step.legalNote.length >= 20);
  });

  assert.equal(COMPLAINT_ROUTES.length, 4);
  const categoryIds = new Set(COMPLAINT_CATEGORIES.map((c) => c.id));
  COMPLAINT_ROUTES.forEach((route) => {
    assert.ok(route.label.length >= 4);
    assert.ok(route.title.length >= 10);
    assert.ok(route.summary.length >= 50);
    assert.ok(route.urgency.length >= 10);
    assert.ok(route.legalBasis.length >= 20);
    assert.ok(route.timeLimit.length >= 20);
    assert.ok(categoryIds.has(route.categoryId));
    assert.ok(Array.isArray(route.ladder) && route.ladder.length >= 3);
    route.ladder.forEach((l) => {
      assert.ok(l.level && l.name.length >= 5 && l.detail.length >= 30 && l.waitRule.length >= 10);
    });
    assert.ok(Array.isArray(route.keyDocuments) && route.keyDocuments.length >= 4);
    assert.ok(Array.isArray(route.channels) && route.channels.length >= 1);
    route.channels.forEach((ch) => {
      assert.ok(ch.name.length >= 4 && ch.detail.length >= 15);
      if (ch.website) {
        const url = new URL(ch.website);
        assert.equal(url.protocol, 'https:');
        assert.ok(ALLOWED_GUIDE_HOSTS.has(url.hostname), `Unexpected guide URL host: ${url.hostname}`);
      }
    });
  });

  assert.equal(COMPLAINT_LETTER_PARTS.length, 8);
  COMPLAINT_LETTER_PARTS.forEach((part, idx) => {
    assert.equal(part.number, idx + 1);
    assert.ok(part.label.length >= 4 && part.whatToWrite.length >= 20 && part.example.length >= 15);
  });

  for (const marker of ['Subject:', 'Relief', 'Annexure', 'Signature']) {
    assert.ok(COMPLAINT_LETTER_TEMPLATE.includes(marker), `Template missing ${marker}`);
  }

  const serialized = JSON.stringify({
    COMPLAINT_PREPARATION_GUIDE,
    COMPLAINT_ROUTES,
    COMPLAINT_LETTER_PARTS,
    COMPLAINT_LETTER_TEMPLATE,
  });
  assert.ok(!serialized.includes('undefined'));
  assert.ok(!serialized.includes('\uFFFD'));

  assert.equal(
    OFFICIAL_HELPLINES.find((h) => h.id === 'help-ejagriti').website,
    'https://e-jagriti.gov.in'
  );
});

test('lookup helpers return matching records or null safely', () => {
  assert.equal(findGuideWalkthroughStep(COMPLAINT_PREPARATION_GUIDE, 'guide-step-3').number, 3);
  assert.equal(findGuideWalkthroughStep(COMPLAINT_PREPARATION_GUIDE, 'missing'), null);
  assert.equal(findGuideWalkthroughStep(null, 'guide-step-1'), null);
  assert.equal(findGuideWalkthroughStep(undefined, null), null);

  assert.equal(findComplaintRoute(COMPLAINT_ROUTES, 'route-cyber-fraud').label, 'Cyber Fraud / Police');
  assert.equal(findComplaintRoute(COMPLAINT_ROUTES, 'nope'), null);
  assert.equal(findComplaintRoute(null, 'route-consumer'), null);
});

test('resolveGuidanceTab and GUIDANCE_TABS cover all four tabs with guide fallback', () => {
  assert.deepEqual(GUIDANCE_TABS, ['guide', 'prep', 'steps', 'wizard']);
  for (const tab of GUIDANCE_TABS) {
    assert.equal(resolveGuidanceTab(tab), tab);
  }
  assert.equal(resolveGuidanceTab('unknown-tab'), 'guide');
  assert.equal(resolveGuidanceTab(null), 'guide');
  assert.equal(resolveGuidanceTab(undefined), 'guide');
});

test('resolveGuidanceTarget routes tab IDs, legacy steps, checklists, walkthrough and routes', () => {
  for (const tab of GUIDANCE_TABS) {
    assert.deepEqual(resolveGuidanceTarget(tab, COLLECTIONS), { tab, focusId: null });
  }
  assert.deepEqual(resolveGuidanceTarget(' step-2 ', COLLECTIONS), {
    tab: 'steps',
    focusId: 'step-2',
  });
  assert.deepEqual(resolveGuidanceTarget('req-evidence', COLLECTIONS), {
    tab: 'prep',
    focusId: 'req-evidence',
  });
  assert.deepEqual(resolveGuidanceTarget('guide-step-4', COLLECTIONS), {
    tab: 'guide',
    focusId: 'guide-step-4',
  });
  assert.deepEqual(resolveGuidanceTarget('route-ombudsman', COLLECTIONS), {
    tab: 'guide',
    focusId: 'route-ombudsman',
  });
  assert.equal(resolveGuidanceTarget('nonexistent-id', COLLECTIONS), null);
  assert.equal(resolveGuidanceTarget('', COLLECTIONS), null);
  assert.equal(resolveGuidanceTarget('   ', COLLECTIONS), null);
  assert.equal(resolveGuidanceTarget(null, COLLECTIONS), null);
  assert.equal(resolveGuidanceTarget(undefined), null);
  assert.equal(resolveGuidanceTarget(123, COLLECTIONS), null);
});

test('getGuidePreparationProgress and getGuidanceItemHistoryInfo are safe on edge inputs', () => {
  assert.deepEqual(getGuidePreparationProgress(COMPLAINT_PREPARATION_GUIDE, []), {
    completed: 0,
    total: 7,
    percent: 0,
  });
  assert.deepEqual(getGuidePreparationProgress(COMPLAINT_PREPARATION_GUIDE, ['guide-step-1', 'guide-step-2', 'guide-step-3']), {
    completed: 3,
    total: 7,
    percent: 43,
  });
  assert.deepEqual(
    getGuidePreparationProgress(COMPLAINT_PREPARATION_GUIDE, [
      'guide-step-1',
      'guide-step-1',
      'unknown-id',
      null,
    ]),
    { completed: 1, total: 7, percent: 14 }
  );
  assert.deepEqual(getGuidePreparationProgress(null, null), {
    completed: 0,
    total: 0,
    percent: 0,
  });
  const allIds = COMPLAINT_PREPARATION_GUIDE.map((s) => s.id);
  assert.deepEqual(getGuidePreparationProgress(COMPLAINT_PREPARATION_GUIDE, allIds), {
    completed: 7,
    total: 7,
    percent: 100,
  });

  assert.deepEqual(getGuidanceItemHistoryInfo('guide-step-2', COLLECTIONS), {
    title: 'Guide Step 2: Identify the Opposite Party & Correct Forum',
    type: 'Complaint Step',
  });
  assert.deepEqual(getGuidanceItemHistoryInfo('step-1', COLLECTIONS), {
    title: `Step ${COMPLAINT_STEPS[0].number}: ${COMPLAINT_STEPS[0].title}`,
    type: 'Complaint Step',
  });
  assert.deepEqual(getGuidanceItemHistoryInfo('req-complainant', COLLECTIONS), {
    title: REQUIRED_INFORMATION.find((r) => r.id === 'req-complainant').category,
    type: 'Required Document',
  });
  assert.equal(getGuidanceItemHistoryInfo('unknown', COLLECTIONS), null);
});

test('search index exposes walkthrough and route entries alongside legacy 6 steps', () => {
  const corpus = buildSearchCorpus();
  assert.equal(COMPLAINT_STEPS.length, 6);

  for (const step of COMPLAINT_STEPS) {
    assert.ok(corpus.some((c) => c.id === step.id && c.view === 'guidance'));
  }

  const guideEntries = corpus.filter(
    (c) =>
      COMPLAINT_PREPARATION_GUIDE.some((s) => s.id === c.id) ||
      COMPLAINT_ROUTES.some((r) => r.id === c.id)
  );
  assert.equal(guideEntries.length, 11);
  assert.ok(guideEntries.every((c) => c.view === 'guidance' && c.type === 'Complaint Step'));
  assert.ok(
    guideEntries.every(
      (c) => !c.searchText.includes('undefined') && !c.searchText.includes('\uFFFD')
    )
  );

  assert.ok(
    searchLegalContent(corpus, 'notarized affidavit', 'Complaint Step').some(
      (r) => r.id === 'guide-step-4'
    )
  );
  assert.ok(
    searchLegalContent(corpus, '50 lakh', 'Complaint Step').some(
      (r) => r.id === 'guide-step-2'
    )
  );
  assert.ok(
    searchLegalContent(corpus, '1930', 'Complaint Step').some(
      (r) => r.id === 'route-cyber-fraud'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'cpgrams', 'Complaint Step').some(
      (r) => r.id === 'route-civic-work'
    )
  );
  assert.ok(
    searchLegalContent(corpus, 'how to prepare a complaint').some(
      (r) => r.id === 'guide-step-1'
    )
  );
});
