export const DOCUMENT_CHECKLIST_FILTERS = Object.freeze([
  'all',
  'essential',
  'remaining',
]);

export const DOCUMENT_CHECKLIST_FILTER_LABELS = Object.freeze({
  all: 'All documents',
  essential: 'Core only',
  remaining: 'Still needed',
});

function safeGroups(groups) {
  return Array.isArray(groups) ? groups.filter((g) => g && typeof g === 'object' && typeof g.id === 'string') : [];
}

function safeItems(group) {
  return Array.isArray(group?.items)
    ? group.items.filter((it) => it && typeof it === 'object' && typeof it.id === 'string')
    : [];
}

function safeCheckedSet(checkedKeys) {
  return new Set(Array.isArray(checkedKeys) ? checkedKeys.filter((k) => typeof k === 'string') : []);
}

function normalizeOptions(options) {
  return options && typeof options === 'object' ? options : {};
}

export function findDocumentChecklistGroup(groups, groupId) {
  if (typeof groupId !== 'string' || !groupId) return null;
  return safeGroups(groups).find((g) => g.id === groupId) || null;
}

export function findDocumentChecklistItem(groups, itemId) {
  if (typeof itemId !== 'string' || !itemId) return null;
  for (const group of safeGroups(groups)) {
    const found = safeItems(group).find((it) => it.id === itemId);
    if (found) return found;
  }
  return null;
}

export function findDocumentChecklistMatch(groups, id) {
  if (typeof id !== 'string' || !id) return null;
  const group = findDocumentChecklistGroup(groups, id);
  if (group) return { group, item: null };
  for (const g of safeGroups(groups)) {
    const item = safeItems(g).find((it) => it.id === id);
    if (item) return { group: g, item };
  }
  return null;
}

export function getDocumentChecklistIds(groups) {
  const ids = [];
  const seen = new Set();
  for (const group of safeGroups(groups)) {
    for (const item of safeItems(group)) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        ids.push(item.id);
      }
    }
  }
  return ids;
}

export function getDocumentChecklistProgress(groups, checkedKeys) {
  const ids = getDocumentChecklistIds(groups);
  const checkedSet = safeCheckedSet(checkedKeys);
  const completed = ids.filter((id) => checkedSet.has(id)).length;
  const total = ids.length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent };
}

export function getDocumentChecklistGroupProgress(group, checkedKeys) {
  const ids = [];
  const seen = new Set();
  for (const item of safeItems(group)) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      ids.push(item.id);
    }
  }
  const checkedSet = safeCheckedSet(checkedKeys);
  const completed = ids.filter((id) => checkedSet.has(id)).length;
  const total = ids.length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent };
}

export function getDocumentChecklistFilterCounts(groups, checkedKeys) {
  const ids = getDocumentChecklistIds(groups);
  const checkedSet = safeCheckedSet(checkedKeys);
  const all = ids.length;
  let essential = 0;
  for (const group of safeGroups(groups)) {
    for (const item of safeItems(group)) {
      if (item.essential === true) essential += 1;
    }
  }
  const remaining = ids.filter((id) => !checkedSet.has(id)).length;
  return { all, essential, remaining };
}

export function filterDocumentChecklistGroups(
  groups,
  options = {}
) {
  const opts = normalizeOptions(options);
  const filter = DOCUMENT_CHECKLIST_FILTERS.includes(opts.filter) ? opts.filter : 'all';
  const checkedSet = safeCheckedSet(opts.checkedKeys);
  const query = typeof opts.query === 'string' ? opts.query.trim().toLowerCase() : '';

  const result = [];
  for (const group of safeGroups(groups)) {
    const groupText = [group.category, group.shortLabel]
      .filter((v) => typeof v === 'string')
      .join(' ')
      .toLowerCase();
    const items = safeItems(group).filter((item) => {
      if (filter === 'essential' && item.essential !== true) return false;
      if (filter === 'remaining' && checkedSet.has(item.id)) return false;
      if (!query) return true;
      const haystack = [
        item.title,
        item.detail,
        item.format,
        groupText,
      ]
        .filter((v) => typeof v === 'string')
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
    if (items.length > 0) {
      result.push({ ...group, items });
    }
  }
  return result;
}

export function buildDocumentChecklistText(groups, checkedKeys = []) {
  const progress = getDocumentChecklistProgress(groups, checkedKeys);
  const checkedSet = safeCheckedSet(checkedKeys);
  const lines = [
    'COMMONLY REQUIRED DOCUMENTS CHECKLIST',
    'Prepared with Claimora',
    '------------------------------------------------------------',
    `Documents ready: ${progress.completed}/${progress.total} (${progress.percent}%)`,
  ];

  let index = 1;
  for (const group of safeGroups(groups)) {
    const items = safeItems(group);
    if (items.length === 0) continue;
    lines.push('', `${index}. ${group.category || group.shortLabel || 'Documents'}`);
    for (const item of items) {
      const mark = checkedSet.has(item.id) ? '[x]' : '[ ]';
      const tag = item.essential === true ? 'Core' : 'Case-specific';
      lines.push(`${mark} ${item.title || item.id} (${tag})`);
      const notes = [item.detail, item.format]
        .filter((v) => typeof v === 'string' && v.trim().length > 0)
        .join(' | ');
      if (notes) lines.push(`      ${notes}`);
    }
    index += 1;
  }

  lines.push(
    '',
    'TIP: Attach clear photocopies/scans with your complaint and carry originals for verification.',
    'Requirements vary by complaint type, authority, and consumer forum.'
  );
  return lines.join('\n');
}
