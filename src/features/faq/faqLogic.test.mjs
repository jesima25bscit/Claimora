import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_ITEMS } from '../../data/legalData.js';
import {
  FAQ_TOPIC_ORDER,
  buildFaqSearchText,
  getFaqTopics,
  getFaqTopicCounts,
  filterFaqs,
} from './faqLogic.js';

const SAMPLE = [
  { id: 'faq-a', topic: 'Legal Basics', question: 'What is MRP?', answer: 'Maximum Retail Price.' },
  { id: 'faq-b', topic: 'Consumer Rights', question: 'Can I get a refund?', answer: 'Usually yes for defective goods.' },
  { id: 'faq-c', topic: 'Legal Basics', question: 'What is an ombudsman?', answer: 'An independent complaint body.' },
];

test('FAQ dataset has simple legal-awareness answers tagged with known topics', () => {
  assert.equal(FAQ_ITEMS.length, 18);
  const ids = new Set(FAQ_ITEMS.map((f) => f.id));
  assert.equal(ids.size, 18);
  for (const faq of FAQ_ITEMS) {
    assert.ok(FAQ_TOPIC_ORDER.includes(faq.topic), `Unexpected topic: ${faq.topic}`);
    assert.ok(faq.question.length > 10);
    assert.ok(faq.answer.length > 30);
    assert.ok(!faq.answer.includes('undefined'));
  }
  assert.deepEqual(getFaqTopics(FAQ_ITEMS), [...FAQ_TOPIC_ORDER]);
  const counts = getFaqTopicCounts(FAQ_ITEMS);
  assert.equal(counts.All, 18);
  assert.equal(counts['Legal Basics'], 7);
  assert.equal(
    Object.entries(counts)
      .filter(([k]) => k !== 'All')
      .reduce((sum, [, v]) => sum + v, 0),
    18
  );
});

test('getFaqTopics and getFaqTopicCounts handle empty and extra topics safely', () => {
  assert.deepEqual(getFaqTopics(null), ['All']);
  assert.deepEqual(getFaqTopicCounts(undefined), { All: 0 });
  assert.deepEqual(getFaqTopics([{ topic: 'Custom Topic' }]), [
    'All',
    'Custom Topic',
  ]);
  assert.deepEqual(getFaqTopicCounts([{ topic: 'Custom Topic' }, {}]), {
    All: 2,
    'Custom Topic': 1,
  });
});

test('buildFaqSearchText includes topic, question, and answer without undefined', () => {
  assert.equal(
    buildFaqSearchText(SAMPLE[0]),
    'legal basics what is mrp? maximum retail price.'
  );
  assert.ok(!buildFaqSearchText(null).includes('undefined'));
});

test('filterFaqs filters by topic and plain query case-insensitively', () => {
  assert.equal(filterFaqs(null).length, 0);
  assert.equal(filterFaqs(SAMPLE, { topic: 'All', query: '  ' }).length, 3);
  assert.deepEqual(
    filterFaqs(SAMPLE, { topic: 'Legal Basics' }).map((f) => f.id),
    ['faq-a', 'faq-c']
  );
  assert.deepEqual(
    filterFaqs(SAMPLE, { topic: 'Legal Basics', query: 'OMBUDSMAN' }).map(
      (f) => f.id
    ),
    ['faq-c']
  );
  assert.deepEqual(
    filterFaqs(SAMPLE, { query: 'refund' }).map((f) => f.id),
    ['faq-b']
  );
  assert.deepEqual(filterFaqs(SAMPLE, { query: 'not-found' }), []);
  assert.deepEqual(filterFaqs(SAMPLE, { topic: 42 }).length, 3);
});
