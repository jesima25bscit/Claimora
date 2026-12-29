export const COMPLAINT_FORM_LIMITS = Object.freeze({
  name: 80,
  category: 60,
  subject: 140,
  description: 2000,
});

export const COMPLAINT_REQUIRED_FIELDS = Object.freeze([
  Object.freeze({
    field: 'name',
    draftKey: 'complainantName',
    label: 'Name',
    domId: 'prep-name',
    maxLength: COMPLAINT_FORM_LIMITS.name,
    multiline: false,
  }),
  Object.freeze({
    field: 'category',
    draftKey: 'category',
    label: 'Category',
    domId: 'prep-cat',
    maxLength: COMPLAINT_FORM_LIMITS.category,
    multiline: false,
  }),
  Object.freeze({
    field: 'subject',
    draftKey: 'subject',
    label: 'Subject',
    domId: 'prep-subject',
    maxLength: COMPLAINT_FORM_LIMITS.subject,
    multiline: false,
  }),
  Object.freeze({
    field: 'description',
    draftKey: 'issueSummary',
    label: 'Description',
    domId: 'prep-summary',
    maxLength: COMPLAINT_FORM_LIMITS.description,
    multiline: true,
  }),
]);

export const COMPLAINT_REQUIRED_FIELD_ORDER = Object.freeze(
  COMPLAINT_REQUIRED_FIELDS.map((f) => f.field)
);

const EMPTY_MESSAGES = Object.freeze({
  name: 'Please enter your Name.',
  category: 'Please choose a Category.',
  subject: 'Please enter a Subject for your complaint.',
  description: 'Please enter a Description of your issue.',
});

function fieldText(draft, key) {
  if (!draft || typeof draft !== 'object') return '';
  const value = draft[key];
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

export function validateComplaintForm(draft) {
  const errors = {};
  for (const f of COMPLAINT_REQUIRED_FIELDS) {
    const value = fieldText(draft, f.draftKey);
    if (!value) {
      errors[f.field] = EMPTY_MESSAGES[f.field];
    } else if (value.length > f.maxLength) {
      errors[f.field] = `${f.label} must be ${f.maxLength} characters or fewer.`;
    }
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function getFirstComplaintFormError(draft) {
  const { valid, errors } = validateComplaintForm(draft);
  if (valid) return null;
  for (const f of COMPLAINT_REQUIRED_FIELDS) {
    if (errors[f.field]) {
      return {
        field: f.field,
        draftKey: f.draftKey,
        domId: f.domId,
        message: errors[f.field],
      };
    }
  }
  return null;
}

export function getComplaintFormCompletion(draft) {
  const { errors } = validateComplaintForm(draft);
  const total = COMPLAINT_REQUIRED_FIELDS.length;
  const completed = COMPLAINT_REQUIRED_FIELDS.filter(
    (f) => !errors[f.field]
  ).length;
  return {
    completed,
    total,
    percent: total ? Math.round((completed / total) * 100) : 0,
  };
}

function withFallback(value, fallback) {
  const text = fieldText({ v: value }, 'v');
  return text || fallback;
}

export function buildComplaintPreviewText(draft) {
  return `FORMAL COMPLAINT DRAFT (Prepared with Claimora)
------------------------------------------------------------
1. Complainant Name: ${withFallback(draft?.complainantName, '[Your Full Name]')}
2. Complaint Category: ${withFallback(draft?.category, '[Select Complaint Category]')}
3. Subject: ${withFallback(draft?.subject, '[Short Complaint Subject]')}
4. Opposite Party (Seller/Authority): ${withFallback(draft?.sellerName, '[Company / Department Name]')}
5. Reference / Order / Docket ID: ${withFallback(draft?.orderRef, '[Order / Invoice / Docket ID]')}
6. Date of Incident / Purchase: ${withFallback(draft?.purchaseDate, '[DD-MM-YYYY]')}
7. Amount Involved (if applicable): ${withFallback(draft?.amount, '[Amount]')}

DESCRIPTION / FACTS:
${withFallback(draft?.issueSummary, '[Describe clearly what happened, dates, and prior support tickets.]')}

RELIEF / REMEDY SOUGHT:
${withFallback(draft?.remedySought, '[Specify the resolution you are seeking]')}

SUPPORTING EVIDENCE CHECKLIST:
- Invoice, receipt, or application acknowledgment
- Screenshots of listing, ad, MRP, or chat logs
- Prior written communication / ticket IDs`;
}
