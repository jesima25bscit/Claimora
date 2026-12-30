import test from 'node:test';
import assert from 'node:assert/strict';
import { EDUCATIONAL_ARTICLES } from '../../data/legalData.js';
import {
  ARTICLE_CATEGORY_ORDER,
  buildArticleSearchText,
  getArticleCategories,
  getArticleCategoryCounts,
  filterArticles,
  findArticleById,
  buildArticleText,
} from './articlesLogic.js';

const SAMPLE = [
  {
    id: 'a-1',
    category: 'Legal Basics',
    title: 'What is law?',
    summary: 'Rules for daily life.',
    inSimpleWords: 'Law protects people.',
    sections: [{ heading: 'Rights', body: 'You have basic protections.' }],
    keyTakeaways: ['Keep receipts'],
  },
  {
    id: 'a-2',
    category: 'Consumer Rights',
    title: 'Refunds',
    summary: ' defective goods.',
    inSimpleWords: 'Ask for a refund.',
    sections: [],
    keyTakeaways: [],
  },
];

test('educational articles cover basic legal knowledge with complete plain-language content', () => {
  assert.equal(EDUCATIONAL_ARTICLES.length, 6);
  const ids = new Set(EDUCATIONAL_ARTICLES.map((a) => a.id));
  assert.equal(ids.size, 6);
  for (const article of EDUCATIONAL_ARTICLES) {
    assert.ok(ARTICLE_CATEGORY_ORDER.includes(article.category));
    assert.ok(article.title.length > 10);
    assert.ok(article.summary.length > 30);
    assert.ok(article.inSimpleWords.length > 30);
    assert.ok(article.readingMinutes >= 1 && article.readingMinutes <= 10);
    assert.ok(Array.isArray(article.sections) && article.sections.length >= 3);
    assert.ok(Array.isArray(article.keyTakeaways) && article.keyTakeaways.length >= 3);
    for (const section of article.sections) {
      assert.ok(section.heading && section.body.length > 40);
    }
    assert.ok(!buildArticleSearchText(article).includes('undefined'));
  }
  assert.deepEqual(getArticleCategories(EDUCATIONAL_ARTICLES), [
    ...ARTICLE_CATEGORY_ORDER,
  ]);
  const counts = getArticleCategoryCounts(EDUCATIONAL_ARTICLES);
  assert.equal(counts.All, 6);
  assert.equal(
    Object.entries(counts)
      .filter(([k]) => k !== 'All')
      .reduce((sum, [, v]) => sum + v, 0),
    6
  );
});

test('getArticleCategories and getArticleCategoryCounts handle empty and extra categories safely', () => {
  assert.deepEqual(getArticleCategories(null), ['All']);
  assert.deepEqual(getArticleCategoryCounts(undefined), { All: 0 });
  assert.deepEqual(getArticleCategories([{ category: 'Custom' }]), [
    'All',
    'Custom',
  ]);
  assert.deepEqual(getArticleCategoryCounts([{ category: 'Custom' }, {}]), {
    All: 2,
    Custom: 1,
  });
});

test('buildArticleSearchText includes category, body, and takeaways without undefined', () => {
  const text = buildArticleSearchText(SAMPLE[0]);
  assert.ok(text.includes('legal basics'));
  assert.ok(text.includes('rights'));
  assert.ok(text.includes('keep receipts'));
  assert.ok(!buildArticleSearchText(null).includes('undefined'));
});

test('filterArticles filters by category and plain query case-insensitively', () => {
  assert.equal(filterArticles(null).length, 0);
  assert.equal(filterArticles(SAMPLE, { query: '   ' }).length, 2);
  assert.deepEqual(
    filterArticles(SAMPLE, { category: 'Legal Basics' }).map((a) => a.id),
    ['a-1']
  );
  assert.deepEqual(
    filterArticles(SAMPLE, { category: 'Legal Basics', query: 'PROTECTS' }).map(
      (a) => a.id
    ),
    ['a-1']
  );
  assert.deepEqual(filterArticles(SAMPLE, { query: 'REFUND' }).map((a) => a.id), [
    'a-2',
  ]);
  assert.deepEqual(filterArticles(SAMPLE, { query: 'not-found' }), []);
  assert.equal(filterArticles(SAMPLE, { category: 42 }).length, 2);
});

test('findArticleById and buildArticleText produce safe plain-text exports', () => {
  assert.equal(findArticleById(null, 'a-1'), null);
  assert.equal(findArticleById(SAMPLE, 'missing'), null);
  assert.equal(findArticleById(SAMPLE, 'a-2').id, 'a-2');
  assert.equal(buildArticleText(null), '');
  const text = buildArticleText(SAMPLE[0]);
  assert.ok(text.includes('What is law?'));
  assert.ok(text.includes('Category: Legal Basics'));
  assert.ok(text.includes('In Simple Words'));
  assert.ok(text.includes('Rights'));
  assert.ok(text.includes('- Keep receipts'));
  assert.ok(!text.includes('undefined'));
});
