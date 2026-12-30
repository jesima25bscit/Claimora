export const SAVED_DRAFT_SORT_OPTIONS = Object.freeze([
  Object.freeze({ id: 'newest', label: 'Newest first' }),
  Object.freeze({ id: 'oldest', label: 'Oldest first' }),
]);

export const SAVED_DRAFT_DETAIL_FIELDS = Object.freeze([
  Object.freeze({ key: 'complainantName', label: 'Complainant Name', placeholder: '-' }),
  Object.freeze({ key: 'category', label: 'Category', placeholder: '-' }),
  Object.freeze({ key: 'subject', label: 'Subject', placeholder: '-' }),
  Object.freeze({ key: 'sellerName', label: 'Opposite Party / Company', placeholder: 'Not provided' }),
  Object.freeze({ key: 'orderRef', label: 'Order / Docket / UTR ID', placeholder: 'Not provided' }),
  Object.freeze({ key: 'purchaseDate', label: 'Incident / Purchase Date', placeholder: 'Not provided' }),
  Object.freeze({ key: 'amount', label: 'Amount Involved', placeholder: 'Not provided' }),
  Object.freeze({ key: 'issueSummary', label: 'Description / Facts', placeholder: 'Not provided' }),
  Object.freeze({ key: 'remedySought', label: 'Relief / Remedy Sought', placeholder: 'Not provided' }),
]);

function fieldValue(draft, key) {
  const value = draft?.[key];
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

export function savedDraftSearchText(draft) {
  return SAVED_DRAFT_DETAIL_FIELDS.map((f) => fieldValue(draft, f.key))
    .join(' ')
    .toLowerCase();
}

export function filterSavedDrafts(drafts, query) {
  const list = Array.isArray(drafts) ? drafts : [];
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter((d) => savedDraftSearchText(d).includes(q));
}

export function sortSavedDrafts(drafts, sort = 'newest') {
  const list = Array.isArray(drafts) ? drafts.slice() : [];
  const dir = sort === 'oldest' ? 1 : -1;
  return list.sort((a, b) => {
    const at = Date.parse(String(a?.savedAt || ''));
    const bt = Date.parse(String(b?.savedAt || ''));
    const aValid = Number.isFinite(at);
    const bValid = Number.isFinite(bt);
    if (!aValid && !bValid) return 0;
    if (!aValid) return 1;
    if (!bValid) return -1;
    return (at - bt) * dir;
  });
}

export function filterAndSortSavedDrafts(drafts, { query = '', sort = 'newest' } = {}) {
  return sortSavedDrafts(filterSavedDrafts(drafts, query), sort);
}

export function getSavedDraftDetails(draft) {
  return SAVED_DRAFT_DETAIL_FIELDS.map((f) => {
    const value = fieldValue(draft, f.key);
    return { ...f, value: value || f.placeholder, filled: Boolean(value) };
  });
}

export function formatSavedDraftText(draft) {
  const details = getSavedDraftDetails(draft);
  return [
    'SAVED COMPLAINT DRAFT (Claimora)',
    '------------------------------------------------------------',
    ...details.map((f, i) => `${i + 1}. ${f.label}: ${f.value}`),
  ].join('\n');
}
