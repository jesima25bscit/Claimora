export const ARTICLE_CATEGORY_ORDER = Object.freeze([
  'All',
  'Legal Basics',
  'Consumer Rights',
  'Complaint Basics',
  'Everyday Law',
]);

export function buildArticleSearchText(article) {
  return [
    article?.category,
    article?.title,
    article?.summary,
    article?.inSimpleWords,
    ...(Array.isArray(article?.sections)
      ? article.sections.flatMap((s) => [s?.heading, s?.body])
      : []),
    ...(Array.isArray(article?.keyTakeaways) ? article.keyTakeaways : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function getArticleCategories(items) {
  const list = Array.isArray(items) ? items : [];
  const present = new Set(
    list.map((a) => a?.category).filter((c) => typeof c === 'string' && c.trim())
  );
  const ordered = ARTICLE_CATEGORY_ORDER.filter(
    (c) => c === 'All' || present.has(c)
  );
  for (const category of present) {
    if (!ordered.includes(category)) ordered.push(category);
  }
  return ordered;
}

export function getArticleCategoryCounts(items) {
  const list = Array.isArray(items) ? items : [];
  const counts = { All: list.length };
  for (const article of list) {
    const category = article?.category;
    if (typeof category === 'string' && category.trim()) {
      counts[category] = (counts[category] || 0) + 1;
    }
  }
  return counts;
}

export function filterArticles(items, { category = 'All', query = '' } = {}) {
  const list = Array.isArray(items) ? items : [];
  const selected = typeof category === 'string' ? category : 'All';
  const q = String(query || '').trim().toLowerCase();
  return list.filter((article) => {
    if (selected !== 'All' && article?.category !== selected) return false;
    if (!q) return true;
    return buildArticleSearchText(article).includes(q);
  });
}

export function findArticleById(items, id) {
  if (!Array.isArray(items) || typeof id !== 'string') return null;
  return items.find((a) => a?.id === id) || null;
}

export function buildArticleText(article) {
  if (!article) return '';
  const lines = [
    article.title,
    `Category: ${article.category || 'General'}`,
    `Reading time: ${article.readingMinutes || 3} min`,
    '',
    article.summary || '',
  ];
  if (article.inSimpleWords) {
    lines.push('', 'In Simple Words', article.inSimpleWords);
  }
  for (const section of Array.isArray(article.sections) ? article.sections : []) {
    lines.push('', section?.heading || 'Details', section?.body || '');
  }
  if (Array.isArray(article.keyTakeaways) && article.keyTakeaways.length) {
    lines.push('', 'Key Takeaways');
    for (const point of article.keyTakeaways) {
      if (point) lines.push(`- ${point}`);
    }
  }
  lines.push('', 'Educational information only; not legal advice.');
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
