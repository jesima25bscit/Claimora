import {
  CONSUMER_RIGHTS,
  CONSUMER_RESPONSIBILITIES,
  CITIZEN_RIGHTS,
  CITIZEN_RESPONSIBILITIES,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STEPS,
  COMPLAINT_PREPARATION_GUIDE,
  COMPLAINT_ROUTES,
  REQUIRED_INFORMATION,
  COMPLAINT_DOCUMENT_CHECKLIST,
  LEGAL_DEFINITIONS,
  CONSUMER_LAWS,
  DECISION_GUIDES,
  OFFICIAL_HELPLINES,
  LEGAL_DOCUMENT_TEMPLATES,
  FAQ_ITEMS,
  EDUCATIONAL_ARTICLES,
} from '../data/legalData.js';

export function buildSearchCorpus() {
  const entries = [];

  CONSUMER_RIGHTS.forEach((r) =>
    entries.push({
      id: r.id,
      type: 'Consumer Right',
      view: 'rights',
      title: r.title,
      summary: r.summary,
      searchText: `${r.title} ${r.summary} ${r.details} ${r.example} ${r.actionTip}`.toLowerCase(),
    })
  );

  CITIZEN_RIGHTS.forEach((r) =>
    entries.push({
      id: r.id,
      type: 'Citizen Right',
      view: 'rights',
      title: r.title,
      summary: r.summary,
      searchText: [
        r.title,
        r.summary,
        r.details,
        r.example,
        r.actionTip,
        r.inSimpleWords,
        r.legalBasis,
        r.appliesTo,
        r.whereToSeekHelp,
        Array.isArray(r.keyPoints) ? r.keyPoints.join(' ') : '',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    })
  );

  CONSUMER_RESPONSIBILITIES.forEach((r) =>
    entries.push({
      id: r.id,
      type: 'Responsibility',
      view: 'rights',
      title: r.title,
      summary: r.summary,
      searchText: `${r.title} ${r.summary} ${r.details} ${r.example} ${r.actionTip}`.toLowerCase(),
    })
  );

  CITIZEN_RESPONSIBILITIES.forEach((r) =>
    entries.push({
      id: r.id,
      type: 'Responsibility',
      view: 'rights',
      title: r.title,
      summary: r.summary,
      searchText: [
        r.title,
        r.badge,
        r.summary,
        r.details,
        r.example,
        r.actionTip,
        r.kind,
        r.group,
        r.inSimpleWords,
        r.legalBasis,
        r.appliesTo,
        r.consequenceIfIgnored,
        Array.isArray(r.keyPoints) ? r.keyPoints.join(' ') : '',
        'citizen responsibility fundamental duty legal duty',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    })
  );

  COMPLAINT_CATEGORIES.forEach((c) =>
    entries.push({
      id: c.id,
      type: 'Complaint Category',
      view: 'categories',
      title: c.name,
      summary: c.summary,
      searchText: [
        c.name,
        c.shortLabel,
        c.group,
        c.severity,
        c.summary,
        c.inSimpleWords,
        c.timeLimit,
        ...(Array.isArray(c.examples) ? c.examples : []),
        ...(Array.isArray(c.warningSigns) ? c.warningSigns : []),
        ...(Array.isArray(c.immediateActions) ? c.immediateActions : []),
        ...(Array.isArray(c.evidenceNeeded) ? c.evidenceNeeded : []),
        ...(Array.isArray(c.typicalRemedies) ? c.typicalRemedies : []),
        ...(Array.isArray(c.whereToFile)
          ? c.whereToFile.flatMap((w) => [w.name, w.detail, w.helpline, w.website])
          : []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    })
  );

  COMPLAINT_STEPS.forEach((s) =>
    entries.push({
      id: s.id,
      type: 'Complaint Step',
      view: 'guidance',
      title: `Step ${s.number}: ${s.title}`,
      summary: s.summary,
      searchText: `${s.title} ${s.summary} ${s.actions.join(' ')} ${s.tip}`.toLowerCase(),
    })
  );

  COMPLAINT_PREPARATION_GUIDE.forEach((s) =>
    entries.push({
      id: s.id,
      type: 'Complaint Step',
      view: 'guidance',
      title: `Guide Step ${s.number}: ${s.title}`,
      summary: s.inSimpleWords,
      searchText: [
        s.title,
        s.inSimpleWords,
        s.duration,
        ...(Array.isArray(s.actions) ? s.actions : []),
        s.avoidMistake,
        s.output,
        s.legalNote,
        'how to prepare a complaint step by step complaint guide',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    })
  );

  COMPLAINT_ROUTES.forEach((r) =>
    entries.push({
      id: r.id,
      type: 'Complaint Step',
      view: 'guidance',
      title: `Complaint Route: ${r.title}`,
      summary: r.summary,
      searchText: [
        r.label,
        r.title,
        r.badge,
        r.urgency,
        r.summary,
        r.legalBasis,
        r.timeLimit,
        ...(Array.isArray(r.keyDocuments) ? r.keyDocuments : []),
        ...(Array.isArray(r.ladder)
          ? r.ladder.flatMap((l) => [l.level, l.name, l.detail, l.waitRule])
          : []),
        ...(Array.isArray(r.channels)
          ? r.channels.flatMap((c) => [c.name, c.detail])
          : []),
        'where to file complaint forum route escalation',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    })
  );

  REQUIRED_INFORMATION.forEach((req) =>
    entries.push({
      id: req.id,
      type: 'Required Document',
      view: 'guidance',
      title: req.category,
      summary: req.whyItMatters,
      searchText: `${req.category} ${req.items.join(' ')} ${req.whyItMatters}`.toLowerCase(),
    })
  );

  COMPLAINT_DOCUMENT_CHECKLIST.forEach((group) =>
    entries.push({
      id: group.id,
      type: 'Required Document',
      view: 'guidance',
      title: group.category,
      summary: group.whyItMatters,
      searchText: [
        group.category,
        group.shortLabel,
        group.whyItMatters,
        ...(Array.isArray(group.items)
          ? group.items.flatMap((item) => [item.title, item.detail, item.format])
          : []),
        'commonly required documents checklist documents for complaint preparation',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    })
  );

  LEGAL_DOCUMENT_TEMPLATES.forEach((doc) =>
    entries.push({
      id: doc.id,
      type: 'Legal Document',
      view: 'documents',
      title: doc.title,
      summary: doc.summary,
      searchText: `${doc.title} ${doc.category} ${doc.summary} ${doc.fieldsNeeded}`.toLowerCase(),
    })
  );

  LEGAL_DEFINITIONS.forEach((d) =>
    entries.push({
      id: d.id,
      type: 'Legal Definition',
      view: 'definitions',
      title: d.term,
      summary: d.plainMeaning,
      searchText: `${d.term} ${d.category} ${d.plainMeaning} ${d.example} ${d.whyItMatters}`.toLowerCase(),
    })
  );

  CONSUMER_LAWS.forEach((l) =>
    entries.push({
      id: l.id,
      type: 'Consumer Law',
      view: 'laws',
      title: l.title,
      summary: l.summary,
      searchText: `${l.title} ${l.category} ${l.summary} ${l.keyTakeaways.join(' ')}`.toLowerCase(),
    })
  );

  DECISION_GUIDES.forEach((g) =>
    entries.push({
      id: g.id,
      type: 'Decision Guide',
      view: 'decisions',
      title: g.title,
      summary: g.recommendation,
      searchText: `${g.title} ${g.question} ${g.recommendation}`.toLowerCase(),
    })
  );

  FAQ_ITEMS.forEach((f) =>
    entries.push({
      id: f.id,
      type: 'FAQ',
      view: 'faq',
      title: f.question,
      summary: f.answer,
      searchText: `${f.topic || ''} ${f.question} ${f.answer}`.toLowerCase(),
    })
  );

  EDUCATIONAL_ARTICLES.forEach((a) =>
    entries.push({
      id: a.id,
      type: 'Legal Article',
      view: 'articles',
      title: a.title,
      summary: a.summary,
      searchText: [
        a.category,
        a.title,
        a.summary,
        a.inSimpleWords,
        ...(Array.isArray(a.sections)
          ? a.sections.flatMap((s) => [s.heading, s.body])
          : []),
        ...(Array.isArray(a.keyTakeaways) ? a.keyTakeaways : []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    })
  );

  OFFICIAL_HELPLINES.forEach((h) =>
    entries.push({
      id: h.id,
      type: 'Official Support',
      view: 'support',
      title: `${h.name} (${h.number})`,
      summary: h.bestFor,
      searchText: `${h.name} ${h.number} ${h.altNumber} ${h.bestFor} ${h.website}`.toLowerCase(),
    })
  );

  return entries;
}

export function searchLegalContent(corpus, query, typeFilter = 'All') {
  const q = query.trim().toLowerCase();
  return corpus.filter((item) => {
    const typeMatch = typeFilter === 'All' || item.type === typeFilter;
    if (!typeMatch) return false;
    if (!q) return true;
    return item.searchText.includes(q);
  });
}
