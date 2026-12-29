export const CITIZEN_RIGHT_GROUPS = [
  { id: 'all', label: 'All Rights' },
  { id: 'equality', label: 'Equality' },
  { id: 'freedom', label: 'Freedoms & Belief' },
  { id: 'safety', label: 'Safety & Privacy' },
  { id: 'knowledge', label: 'Learning & Information' },
  { id: 'justice', label: 'Justice & Legal Aid' },
];

export const RIGHTS_TABS = [
  'citizen-rights',
  'consumer-rights',
  'responsibilities',
];

export function findCitizenRight(items, id) {
  if (!Array.isArray(items) || !id) return null;
  return items.find((item) => item && item.id === id) || null;
}

export function resolveRightsTab(target) {
  if (typeof target !== 'string' || !target) return 'citizen-rights';
  if (RIGHTS_TABS.includes(target)) return target;
  return 'citizen-rights';
}

export function filterCitizenRights(items, { query = '', group = 'all' } = {}) {
  const list = Array.isArray(items) ? items : [];
  const q = String(query || '').trim().toLowerCase();
  const validGroup = CITIZEN_RIGHT_GROUPS.some((g) => g.id === group)
    ? group
    : 'all';

  return list.filter((item) => {
    if (!item) return false;
    if (validGroup !== 'all' && item.group !== validGroup) return false;
    if (!q) return true;
    const haystack = [
      item.title,
      item.badge,
      item.summary,
      item.details,
      item.example,
      item.actionTip,
      item.inSimpleWords,
      item.legalBasis,
      item.appliesTo,
      item.whereToSeekHelp,
      Array.isArray(item.keyPoints) ? item.keyPoints.join(' ') : '',
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getCitizenRightCounts(items) {
  const list = Array.isArray(items) ? items.filter(Boolean) : [];
  const counts = { all: list.length };
  for (const group of CITIZEN_RIGHT_GROUPS) {
    if (group.id === 'all') continue;
    counts[group.id] = list.filter((item) => item.group === group.id).length;
  }
  return counts;
}
