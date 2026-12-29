export const CATEGORY_GROUPS = [
  {
    id: 'consumer',
    label: 'Consumer',
    description: 'Shopping, refunds, quality, billing, and advertising disputes',
  },
  {
    id: 'cybercrime',
    label: 'Cybercrime',
    description: 'Online fraud, hacking, scams, and digital abuse',
  },
  {
    id: 'public',
    label: 'Public Services',
    description: 'Civic bodies, utilities, certificates, and CPGRAMS',
  },
  {
    id: 'workplace',
    label: 'Workplace',
    description: 'Salary, termination, safety, and workplace harassment',
  },
];

export const FEATURED_CATEGORY_IDS = [
  'cat-consumer',
  'cat-cybercrime',
  'cat-public',
  'cat-workplace',
];

export function getFeaturedCategories(categories) {
  if (!Array.isArray(categories)) return [];
  return FEATURED_CATEGORY_IDS.map((id) =>
    categories.find((c) => c && c.id === id)
  ).filter(Boolean);
}

export function findComplaintCategory(categories, id) {
  if (!Array.isArray(categories) || !id) return null;
  return categories.find((c) => c && c.id === id) || null;
}

export function getCategoryGroupLabel(groupId) {
  const found = CATEGORY_GROUPS.find((g) => g.id === groupId);
  return found ? found.label : 'Complaint Category';
}

export function getCategoryGroupCounts(categories) {
  const list = Array.isArray(categories) ? categories.filter(Boolean) : [];
  const counts = { all: list.length, consumer: 0, cybercrime: 0, public: 0, workplace: 0 };
  for (const c of list) {
    if (Object.prototype.hasOwnProperty.call(counts, c.group) && c.group !== 'all') {
      counts[c.group] += 1;
    }
  }
  return counts;
}

function categoryHaystack(c) {
  const whereParts = Array.isArray(c.whereToFile)
    ? c.whereToFile.flatMap((w) => (w ? [w.name, w.detail, w.helpline] : []))
    : [];
  const groupsLabel = getCategoryGroupLabel(c.group);
  const listFields = [
    ...(Array.isArray(c.examples) ? c.examples : []),
    ...(Array.isArray(c.warningSigns) ? c.warningSigns : []),
    ...(Array.isArray(c.immediateActions) ? c.immediateActions : []),
    ...(Array.isArray(c.evidenceNeeded) ? c.evidenceNeeded : []),
    ...(Array.isArray(c.typicalRemedies) ? c.typicalRemedies : []),
    ...whereParts,
  ];
  return [
    c.name,
    c.shortLabel,
    c.summary,
    c.inSimpleWords,
    c.timeLimit,
    groupsLabel,
    ...listFields,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function filterComplaintCategories(categories, { group = 'all', query = '' } = {}) {
  if (!Array.isArray(categories)) return [];
  const normalizedQuery = String(query || '').trim().toLowerCase();

  return categories.filter((c) => {
    if (!c) return false;
    if (group && group !== 'all' && c.group !== group) return false;
    if (!normalizedQuery) return true;
    return categoryHaystack(c).includes(normalizedQuery);
  });
}
