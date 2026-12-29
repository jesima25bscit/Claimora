export const CITIZEN_RIGHT_GROUPS = [
  { id: 'all', label: 'All Rights' },
  { id: 'equality', label: 'Equality' },
  { id: 'freedom', label: 'Freedoms & Belief' },
  { id: 'safety', label: 'Safety & Privacy' },
  { id: 'knowledge', label: 'Learning & Information' },
  { id: 'justice', label: 'Justice & Legal Aid' },
];

export const CITIZEN_DUTY_GROUPS = [
  { id: 'all', label: 'All Duties' },
  { id: 'constitution', label: 'Constitution & Nation' },
  { id: 'law-safety', label: 'Law, Roads & Safety' },
  { id: 'tax-honesty', label: 'Taxes & Anti-Corruption' },
  { id: 'community', label: 'Family & Environment' },
  { id: 'digital-civic', label: 'Digital & Civic Integrity' },
];

export const RIGHTS_TABS = [
  'citizen-rights',
  'citizen-responsibilities',
  'consumer-rights',
  'responsibilities',
];

const RIGHTS_COLLECTIONS_FALLBACK = {};

export function findCitizenRight(items, id) {
  if (!Array.isArray(items) || !id) return null;
  return items.find((item) => item && item.id === id) || null;
}

export function findCitizenResponsibility(items, id) {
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

export function filterCitizenResponsibilities(
  items,
  { query = '', group = 'all' } = {}
) {
  const list = Array.isArray(items) ? items : [];
  const q = String(query || '').trim().toLowerCase();
  const validGroup = CITIZEN_DUTY_GROUPS.some((g) => g.id === group)
    ? group
    : 'all';

  return list.filter((item) => {
    if (!item) return false;
    if (validGroup !== 'all' && item.group !== validGroup) return false;
    if (!q) return true;
    const haystack = [
      item.title,
      item.badge,
      item.kind,
      item.summary,
      item.details,
      item.example,
      item.actionTip,
      item.inSimpleWords,
      item.legalBasis,
      item.appliesTo,
      item.consequenceIfIgnored,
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

export function getCitizenResponsibilityCounts(items) {
  const list = Array.isArray(items) ? items.filter(Boolean) : [];
  const counts = { all: list.length };
  for (const group of CITIZEN_DUTY_GROUPS) {
    if (group.id === 'all') continue;
    counts[group.id] = list.filter((item) => item.group === group.id).length;
  }
  return counts;
}

export function resolveRightsTarget(
  target,
  {
    citizenRights = [],
    citizenResponsibilities = [],
    consumerRights = [],
    consumerResponsibilities = [],
  } = RIGHTS_COLLECTIONS_FALLBACK
) {
  if (typeof target !== 'string') return null;
  const value = target.trim();
  if (!value) return null;

  if (RIGHTS_TABS.includes(value)) {
    return { tab: value, focusId: null };
  }

  if (findCitizenRight(citizenRights, value)) {
    return { tab: 'citizen-rights', focusId: value };
  }

  if (findCitizenResponsibility(citizenResponsibilities, value)) {
    return { tab: 'citizen-responsibilities', focusId: value };
  }

  if (
    Array.isArray(consumerRights) &&
    consumerRights.some((r) => r && r.id === value)
  ) {
    return { tab: 'consumer-rights', focusId: value };
  }

  if (
    Array.isArray(consumerResponsibilities) &&
    consumerResponsibilities.some((r) => r && r.id === value)
  ) {
    return { tab: 'responsibilities', focusId: value };
  }

  return null;
}
