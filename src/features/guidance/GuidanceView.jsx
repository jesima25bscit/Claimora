import React, { useState, useEffect } from 'react';
import {
  Compass,
  ListChecks,
  FileSpreadsheet,
  CheckCircle2,
  Circle,
  Copy,
  Download,
  BookmarkPlus,
  ArrowRight,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import {
  COMPLAINT_STEPS,
  REQUIRED_INFORMATION,
  COMPLAINT_DOCUMENT_CHECKLIST,
  BEGINNER_PATHS,
  COMPLAINT_CATEGORIES,
  COMPLAINT_PREPARATION_GUIDE,
  COMPLAINT_ROUTES,
  COMPLAINT_LETTER_PARTS,
  COMPLAINT_LETTER_TEMPLATE,
} from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';
import { FieldError } from '../../components/common/FieldError';
import {
  resolveGuidanceTab,
  resolveGuidanceTarget,
  findComplaintRoute,
  getGuidePreparationProgress,
  getGuidanceItemHistoryInfo,
} from './guidanceLogic';
import {
  COMPLAINT_FORM_LIMITS,
  validateComplaintDraft,
  getFirstComplaintDraftError,
  getComplaintFormCompletion,
  buildComplaintPreviewText,
} from './complaintFormLogic';
import {
  DOCUMENT_CHECKLIST_FILTERS,
  DOCUMENT_CHECKLIST_FILTER_LABELS,
  findDocumentChecklistMatch,
  getDocumentChecklistProgress,
  getDocumentChecklistGroupProgress,
  getDocumentChecklistFilterCounts,
  filterDocumentChecklistGroups,
  buildDocumentChecklistText,
} from './documentChecklistLogic';

const GUIDE_COLLECTIONS = {
  steps: COMPLAINT_STEPS,
  requiredInfo: REQUIRED_INFORMATION,
  walkthrough: COMPLAINT_PREPARATION_GUIDE,
  routes: COMPLAINT_ROUTES,
  documentChecklist: COMPLAINT_DOCUMENT_CHECKLIST,
};

function guideDomId(id) {
  return `guide-card-${id}`;
}

export function GuidanceView({
  store,
  onNotify,
  onNavigate,
  initialTab,
  focusTarget = null,
}) {
  const requestedTarget = focusTarget || initialTab || 'guide';
  const [tab, setTab] = useState(
    () =>
      resolveGuidanceTarget(requestedTarget, GUIDE_COLLECTIONS)?.tab ||
      resolveGuidanceTab(requestedTarget)
  );
  const [highlightedId, setHighlightedId] = useState(null);
  const [selectedRouteId, setSelectedRouteId] = useState('route-consumer');
  const [reviewedSteps, setReviewedSteps] = useState([]);
  const [issueType, setIssueType] = useState('defective');
  const [contactedSeller, setContactedSeller] = useState('no');
  const [hasProof, setHasProof] = useState('yes');
  const [formSubmitAttempted, setFormSubmitAttempted] = useState(false);
  const [docFilter, setDocFilter] = useState('all');
  const [docQuery, setDocQuery] = useState('');

  const draft = store.complaintDraft;
  const setDraft = store.updateComplaintDraft;
  const formValidation = validateComplaintDraft(draft);
  const formCompletion = getComplaintFormCompletion(draft);
  const getFieldError = (fieldKey) =>
    formSubmitAttempted ? formValidation.errors[fieldKey] || null : null;

  const scrollToElement = (domId) => {
    setTimeout(() => {
      const el = document.getElementById(domId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  };

  const switchTab = (nextTab) => {
    setHighlightedId(null);
    setTab(resolveGuidanceTab(nextTab));
  };

  useEffect(() => {
    const resolved = resolveGuidanceTarget(requestedTarget, GUIDE_COLLECTIONS);
    if (!resolved) {
      setTab(resolveGuidanceTab(requestedTarget));
      setHighlightedId(null);
      return;
    }
    setTab(resolved.tab);
    setHighlightedId(resolved.focusId);
    if (resolved.focusId) {
      const route = findComplaintRoute(COMPLAINT_ROUTES, resolved.focusId);
      if (route) setSelectedRouteId(route.id);
      if (
        findDocumentChecklistMatch(
          COMPLAINT_DOCUMENT_CHECKLIST,
          resolved.focusId
        )
      ) {
        setDocFilter('all');
        setDocQuery('');
      }
      const info = getGuidanceItemHistoryInfo(resolved.focusId, GUIDE_COLLECTIONS);
      if (info) {
        store.recordHistory({
          id: `view-guidance-${resolved.focusId}`,
          title: info.title,
          type: info.type,
          view: 'guidance',
          action: 'Opened item from link or search',
        });
      }
      scrollToElement(
        route ? 'guide-route-selector' : guideDomId(resolved.focusId)
      );
    }
  }, [requestedTarget]);

  useEffect(() => {
    if (highlightedId) return;
    store.recordHistory({
      id: `view-guidance-${tab}`,
      title:
        tab === 'guide'
          ? 'How to Prepare a Complaint Guide'
          : tab === 'wizard'
          ? 'Where to Begin Wizard'
          : tab === 'prep'
          ? 'Complaint Form & Required Information'
          : 'Step-by-Step Complaint Guidance',
      type: 'Complaint Guidance',
      view: 'guidance',
      action: 'Opened guide',
    });
  }, [tab]);

  const guideProgress = getGuidePreparationProgress(
    COMPLAINT_PREPARATION_GUIDE,
    reviewedSteps
  );
  const activeRoute =
    findComplaintRoute(COMPLAINT_ROUTES, selectedRouteId) || COMPLAINT_ROUTES[0];

  const toggleReviewedStep = (id) => {
    setReviewedSteps((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const jumpToGuideStep = (id) => {
    setHighlightedId(id);
    scrollToElement(guideDomId(id));
  };

  const copyGuideTemplate = async () => {
    try {
      await navigator.clipboard.writeText(COMPLAINT_LETTER_TEMPLATE);
      onNotify?.('Complaint letter template copied to clipboard');
    } catch {
      onNotify?.('Select and copy the template text below');
    }
  };

  const totalChecklistItems = REQUIRED_INFORMATION.reduce(
    (sum, sec) => sum + sec.items.length,
    0
  );
  const reqCheckKeys = new Set(
    REQUIRED_INFORMATION.flatMap((sec) =>
      sec.items.map((_, idx) => `${sec.id}-${idx}`)
    )
  );
  const checkedCount = store.prepChecks.filter((key) =>
    reqCheckKeys.has(key)
  ).length;
  const prepPercent = Math.round(
    (checkedCount / Math.max(1, totalChecklistItems)) * 100
  );

  const docProgress = getDocumentChecklistProgress(
    COMPLAINT_DOCUMENT_CHECKLIST,
    store.prepChecks
  );
  const docFilterCounts = getDocumentChecklistFilterCounts(
    COMPLAINT_DOCUMENT_CHECKLIST,
    store.prepChecks
  );
  const visibleDocGroups = filterDocumentChecklistGroups(
    COMPLAINT_DOCUMENT_CHECKLIST,
    {
      filter: docFilter,
      checkedKeys: store.prepChecks,
      query: docQuery,
    }
  );
  const documentChecklistText = buildDocumentChecklistText(
    COMPLAINT_DOCUMENT_CHECKLIST,
    store.prepChecks
  );

  const copyDocumentChecklist = async () => {
    try {
      await navigator.clipboard.writeText(documentChecklistText);
      onNotify?.('Document checklist copied to clipboard');
    } catch {
      onNotify?.('Use Save .txt to export your document checklist');
    }
  };

  const downloadDocumentChecklist = () => {
    try {
      const blob = new Blob([documentChecklistText], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'claimora-required-documents-checklist.txt';
      a.click();
      URL.revokeObjectURL(url);
      onNotify?.('Downloaded claimora-required-documents-checklist.txt');
    } catch {
      onNotify?.('Use Copy to save your document checklist');
    }
  };

  const wizardPlan = BEGINNER_PATHS[issueType] || BEGINNER_PATHS.defective;

  const generatedComplaintSummary = buildComplaintPreviewText(draft);

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(generatedComplaintSummary);
      onNotify?.('Complaint summary copied to clipboard');
    } catch {
      onNotify?.('Select and copy the summary text below');
    }
  };

  const downloadSummary = () => {
    try {
      const blob = new Blob([generatedComplaintSummary], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'claimora-complaint-draft.txt';
      a.click();
      URL.revokeObjectURL(url);
      onNotify?.('Downloaded claimora-complaint-draft.txt');
    } catch {
      onNotify?.('Use Copy Summary to save your draft');
    }
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    setFormSubmitAttempted(true);
    const firstError = getFirstComplaintDraftError(draft);
    if (firstError) {
      onNotify?.(`${firstError.message} Please fix the highlighted field before saving.`);
      scrollToElement(firstError.domId);
      const fieldEl = document.getElementById(firstError.domId);
      if (fieldEl?.focus) setTimeout(() => fieldEl.focus(), 140);
      return;
    }
    const saved = store.saveComplaintDraft(draft);
    setFormSubmitAttempted(false);
    onNotify?.(`Saved complaint draft: ${saved.subject}`);
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Complaint Guidance &amp; Preparation</h2>
          <p className="section-subtitle">
            Step-by-step instructions, beginner start helper, complaint preparation form, and document checklist.
          </p>
        </div>
      </div>

      <div className="tab-row">
        <button
          type="button"
          className={`tab-pill ${tab === 'guide' ? 'active' : ''}`}
          onClick={() => switchTab('guide')}
        >
          <BookOpen size={16} />
          How to Prepare a Complaint
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'prep' ? 'active' : ''}`}
          onClick={() => switchTab('prep')}
        >
          <FileSpreadsheet size={16} />
          Complaint Form &amp; Prep ({checkedCount}/{totalChecklistItems})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'steps' ? 'active' : ''}`}
          onClick={() => switchTab('steps')}
        >
          <ListChecks size={16} />
          6-Step Guidance ({store.completedSteps.length}/6)
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'wizard' ? 'active' : ''}`}
          onClick={() => switchTab('wizard')}
        >
          <Compass size={16} />
          Where Do I Begin?
        </button>
      </div>

      {/* TAB 0: HOW TO PREPARE A COMPLAINT — STEP-BY-STEP GUIDE */}
      {tab === 'guide' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="rights-intro-card">
            <div className="rights-intro-icon" aria-hidden="true">
              <BookOpen size={26} />
            </div>
            <div>
              <span className="pill pill-accent">Step-by-Step Walkthrough</span>
              <h3>How to Prepare a Complaint — From First Notice to Final Relief</h3>
              <p>
                Follow the 7 steps below in order: decide urgency, name the right party and forum, organize evidence into numbered annexures, write an 8-part complaint, review and submit it on official channels, then track it to closure. Informal notices to a seller differ from formal Consumer Commission filings (which require a signed notarized affidavit and prescribed format). Engaging an advocate is not mandatory before Consumer Commissions.
              </p>
              <p className="rights-intro-note">
                General legal awareness only, not personal legal advice. Claimora drafts offline on your device — you submit only through official portals or offices. Free legal aid for eligible persons: NALSA helpline 15100. False statements or suppression of facts can have legal consequences for the filer.
              </p>
            </div>
          </div>

          <section
            id="guide-route-selector"
            className={`card guide-route-card ${
              highlightedId === activeRoute.id ? 'rights-card-highlight' : ''
            }`}
          >
            <div className="card-top">
              <div>
                <h3>Choose Your Complaint Route First</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Where you file depends on the type of dispute. Pick a route to see its escalation ladder,
                  deadlines, documents, and official channels.
                </p>
              </div>
              <span className="pill pill-accent">{activeRoute.badge}</span>
            </div>

            <div className="guide-jump-row" role="group" aria-label="Complaint routes">
              {COMPLAINT_ROUTES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={activeRoute.id === r.id}
                  className={`btn btn-sm ${
                    activeRoute.id === r.id ? 'btn-primary' : 'btn-outline'
                  }`}
                  onClick={() => {
                    setSelectedRouteId(r.id);
                    setHighlightedId(r.id);
                  }}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="guide-step-head">
              <h4 style={{ margin: 0 }}>{activeRoute.title}</h4>
              <span className="pill pill-primary">{activeRoute.urgency}</span>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {activeRoute.summary}
            </p>
            <div className="rights-legal-ref">
              <strong>Legal basis:</strong> {activeRoute.legalBasis}
            </div>

            <div>
              <h4 style={{ marginBottom: 10 }}>Escalation Ladder</h4>
              <ul className="guide-ladder">
                {activeRoute.ladder.map((rung) => (
                  <li key={rung.level} className="guide-ladder-item">
                    <span className="pill pill-primary guide-ladder-badge">
                      {rung.level}
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                      <strong style={{ fontSize: '0.94rem' }}>{rung.name}</strong>
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {rung.detail}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        <strong>When to move ahead:</strong> {rung.waitRule}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="duty-ignore-box callout-box">
              <strong>Deadlines &amp; Fee Rules to Watch:</strong> {activeRoute.timeLimit}
            </div>

            <div className="grid-2">
              <div>
                <h4 style={{ marginBottom: 8 }}>Documents for This Route</h4>
                <ul className="bullet-list">
                  {activeRoute.keyDocuments.map((doc, i) => (
                    <li key={i} style={{ fontSize: '0.88rem' }}>{doc}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ marginBottom: 8 }}>Official Channels</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {activeRoute.channels.map((ch) => (
                    <div key={ch.name} className="guide-ladder-item" style={{ flexDirection: 'column', gap: 4 }}>
                      {ch.website ? (
                        <a
                          href={ch.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontWeight: 700, fontSize: '0.9rem' }}
                        >
                          {ch.name} ↗
                        </a>
                      ) : (
                        <strong style={{ fontSize: '0.9rem' }}>{ch.name}</strong>
                      )}
                      <span style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                        {ch.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="action-bar" style={{ marginTop: 'auto' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onNavigate('categories', activeRoute.categoryId)}
              >
                Open Category Playbook <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => switchTab('prep')}
              >
                Open Complaint Form
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onNavigate('support')}
              >
                Support &amp; Helplines
              </button>
            </div>
          </section>

          <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <div className="card-top">
                <div>
                  <h3>7-Step Complaint Preparation Timeline</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Work through each step at your own pace. Mark a step reviewed to track your preparation —
                    this progress stays on this screen only and does not overwrite your saved drafts.
                  </p>
                </div>
                <span className="pill pill-success">
                  {guideProgress.completed}/{guideProgress.total} Reviewed
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${guideProgress.percent}%` }}
                />
              </div>
              <div className="guide-jump-row" role="group" aria-label="Jump to guide step">
                {COMPLAINT_PREPARATION_GUIDE.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`btn btn-sm ${
                      highlightedId === s.id ? 'btn-primary' : 'btn-outline'
                    }`}
                    onClick={() => jumpToGuideStep(s.id)}
                  >
                    Step {s.number}
                  </button>
                ))}
              </div>
            </div>

            {COMPLAINT_PREPARATION_GUIDE.map((step, index) => {
              const reviewed = reviewedSteps.includes(step.id);
              const isHighlighted = highlightedId === step.id;
              const nextStep = COMPLAINT_PREPARATION_GUIDE[index + 1];
              return (
                <article
                  key={step.id}
                  id={guideDomId(step.id)}
                  className={`card guide-step-card ${
                    isHighlighted ? 'rights-card-highlight' : ''
                  }`}
                >
                  <div className="card-top">
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div
                        className={`icon-box ${reviewed ? 'icon-success' : 'icon-primary'}`}
                        style={{ fontWeight: 800, fontSize: '1rem' }}
                      >
                        {step.number}
                      </div>
                      <div>
                        <span className="pill pill-primary" style={{ marginBottom: 4 }}>
                          Step {step.number} of 7 • {step.duration}
                        </span>
                        <h3>{step.title}</h3>
                      </div>
                    </div>
                    {reviewed && (
                      <span className="pill pill-success">Reviewed</span>
                    )}
                  </div>

                  <div className="callout-box rights-simple-box">
                    <div className="rights-simple-label">In Simple Words</div>
                    <p>{step.inSimpleWords}</p>
                  </div>

                  <div>
                    <h4 style={{ marginBottom: 8 }}>What to Do</h4>
                    <ol className="bullet-list">
                      {step.actions.map((act, i) => (
                        <li key={i}>{act}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="duty-ignore-box callout-box">
                    <strong>Mistake to Avoid:</strong> {step.avoidMistake}
                  </div>

                  {step.id === 'guide-step-4' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <h4 style={{ marginBottom: 0 }}>
                        Anatomy of a Complaint Letter — 8 Parts in Order
                      </h4>
                      <div className="grid-2">
                        {COMPLAINT_LETTER_PARTS.map((part) => (
                          <div key={part.number} className="guide-ladder-item">
                            <span className="pill pill-primary guide-ladder-badge">
                              Part {part.number}
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                              <strong style={{ fontSize: '0.92rem' }}>{part.label}</strong>
                              <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                                {part.whatToWrite}
                              </span>
                              <span style={{ fontSize: '0.82rem', fontStyle: 'italic' }}>
                                Example: {part.example}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="callout-box">
                    <strong>What You Have After This Step:</strong> {step.output}
                  </div>

                  <div className="rights-legal-ref">
                    <strong>Legal reference:</strong> {step.legalNote}
                  </div>

                  <div className="action-bar">
                    <button
                      type="button"
                      className={`learned-btn ${reviewed ? 'done' : ''}`}
                      onClick={() => toggleReviewedStep(step.id)}
                    >
                      {reviewed ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                      {reviewed ? 'Reviewed' : 'Mark Reviewed'}
                    </button>
                    {nextStep ? (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => jumpToGuideStep(nextStep.id)}
                      >
                        Next: Step {nextStep.number} <ArrowRight size={14} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => switchTab('prep')}
                      >
                        Open Complaint Form <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </section>

          <section className="card">
            <div className="card-top">
              <div>
                <h3>Copy-Ready Complaint Letter Template</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Copy this plain-text structure into your notes or Word document and replace every
                  [bracketed] placeholder with your verified details. For Consumer Commission filings,
                  also prepare the prescribed format and notarized affidavit required by that Commission.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={copyGuideTemplate}
                >
                  <Copy size={14} /> Copy Template
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => switchTab('prep')}
                >
                  Open Complaint Form
                </button>
              </div>
            </div>
            <div className="draft-preview">{COMPLAINT_LETTER_TEMPLATE}</div>
          </section>

          <section className="rights-help-strip">
            <div>
              <BookOpen size={20} aria-hidden="true" />
              <div>
                <strong>Need to go further?</strong>
                <span>
                  Use the form to save a draft, review the 6-step action habits, or answer the beginner questions.
                </span>
              </div>
            </div>
            <div className="rights-help-strip-btns">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => switchTab('prep')}
              >
                Complaint Form &amp; Prep
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => switchTab('steps')}
              >
                6-Step Guidance
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => switchTab('wizard')}
              >
                Where Do I Begin?
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onNavigate('support')}
              >
                Official Helplines
              </button>
            </div>
          </section>
        </div>
      )}

      {/* TAB 1: BEGINNER WIZARD */}
      {tab === 'wizard' && (
        <div className="grid-2">
          <div className="card">
            <h3>Tell Us What Happened</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Never filed a complaint before? Answer 3 quick questions to get a personalized starting roadmap.
            </p>

            <div>
              <label className="field-label" htmlFor="wizard-issue">
                1. Which issue matches your situation best?
              </label>
              <select
                id="wizard-issue"
                className="field-select"
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
              >
                <option value="defective">Defective or damaged product / poor service</option>
                <option value="fraud">Scam, phishing, or unauthorized payment (Fraud)</option>
                <option value="overcharging">Overcharging above MRP, double charge, or hidden fees</option>
                <option value="misleading">Misleading advertisement or false promise</option>
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="wizard-contacted">
                2. Have you contacted the seller or authority in writing yet?
              </label>
              <select
                id="wizard-contacted"
                className="field-select"
                value={contactedSeller}
                onChange={(e) => setContactedSeller(e.target.value)}
              >
                <option value="no">No, I have not contacted them yet</option>
                <option value="yes-waiting">Yes, waiting for a reply (under 7 days)</option>
                <option value="yes-rejected">Yes, they ignored or rejected my request</option>
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="wizard-proof">
                3. Do you have your bill, receipt, or payment transaction ID?
              </label>
              <select
                id="wizard-proof"
                className="field-select"
                value={hasProof}
                onChange={(e) => setHasProof(e.target.value)}
              >
                <option value="yes">Yes, I have receipts/screenshots</option>
                <option value="partial">Only bank/UPI statement or partial screenshots</option>
                <option value="no">No receipt yet</option>
              </select>
            </div>
          </div>

          <div className="card">
            <div className="card-top">
              <div>
                <span className="pill pill-accent" style={{ marginBottom: 8 }}>
                  {wizardPlan.urgency}
                </span>
                <h3>{wizardPlan.title}</h3>
              </div>
            </div>

            <div className="callout-box">
              <strong>Recommended First Move: </strong>
              {issueType === 'fraud'
                ? 'Do NOT wait 7 days - freeze cards/accounts and report to 1930 & your bank immediately.'
                : contactedSeller === 'no'
                ? 'Preserve all evidence first, then send a short written notice with a 7-14 day deadline.'
                : contactedSeller === 'yes-waiting'
                ? 'Organize your documents in the Complaint Form while tracking their reply deadline.'
                : 'You already gave notice - proceed directly to National Consumer Helpline (1915) or the relevant Ombudsman.'}
            </div>

            {hasProof !== 'yes' && (
              <div className="callout-box" style={{ borderLeftColor: 'var(--warning)' }}>
                <strong>Evidence Tip:</strong> Download your bank/UPI transaction history
                and screenshot any order emails or SMS confirmations right away - those
                serve as valid proof of payment.
              </div>
            )}

            <div>
              <h4 style={{ marginBottom: 8 }}>Your Action Steps:</h4>
              <ol className="bullet-list">
                {wizardPlan.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate(wizardPlan.recommendedView, wizardPlan.recommendedItemId)}
              >
                Open Category Playbook <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setTab('prep')}
              >
                Open Complaint Form
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 6-STEP GUIDANCE */}
      {tab === 'steps' && (
        <div className="grid-2">
          {COMPLAINT_STEPS.map((step) => {
            const done = store.completedSteps.includes(step.id);
            return (
              <article
                key={step.id}
                id={guideDomId(step.id)}
                className={`card ${
                  highlightedId === step.id ? 'rights-card-highlight' : ''
                }`}
              >
                <div className="card-top">
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div
                      className={`icon-box ${done ? 'icon-success' : 'icon-primary'}`}
                      style={{ fontWeight: 800, fontSize: '1rem' }}
                    >
                      {step.number}
                    </div>
                    <div>
                      <span className="pill pill-primary" style={{ marginBottom: 4 }}>
                        {step.duration}
                      </span>
                      <h3>{step.title}</h3>
                    </div>
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {step.summary}
                </p>

                <ul className="bullet-list">
                  {step.actions.map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>

                <div className="callout-box">
                  <strong>Pro Tip:</strong> {step.tip}
                </div>

                <div className="action-bar">
                  <ActionControls
                    item={{
                      id: step.id,
                      type: 'Complaint Step',
                      title: `Step ${step.number}: ${step.title}`,
                      summary: step.summary,
                      view: 'guidance',
                    }}
                    store={store}
                    onNotify={onNotify}
                    showLearned={false}
                  />
                  <button
                    type="button"
                    className={`learned-btn ${done ? 'done' : ''}`}
                    onClick={() => {
                      store.toggleStepCompleted(step);
                      onNotify?.(
                        done
                          ? `Reopened Step ${step.number}`
                          : `Marked Step ${step.number} complete`
                      );
                    }}
                  >
                    {done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                    {done ? 'Step Complete' : 'Mark Complete'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 3: COMPLAINT PREPARATION FORM & REQUIRED CHECKLIST (Prompts 10, 11, 16) */}
      {tab === 'prep' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Complaint Preparation Form */}
          <form className="card" onSubmit={handleSaveDraft} noValidate>
            <div className="card-top">
              <div>
                <h3>Complaint Preparation Form</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Fill in Name, Category, Subject, and Description to save a complaint draft offline or export it. Fields marked * are required.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  store.resetComplaintDraft();
                  setFormSubmitAttempted(false);
                  onNotify?.('Complaint form cleared');
                }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="grid-2">
              <div className="form-grid" style={{ gridColumn: 'span 1' }}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      flexWrap: 'wrap',
                      marginBottom: 6,
                      fontSize: '0.82rem',
                    }}
                  >
                    <span style={{ color: 'var(--text-secondary)' }}>
                      Required fields completed
                    </span>
                    <span
                      className={`pill ${
                        formCompletion.percent === 100
                          ? 'pill-success'
                          : 'pill-accent'
                      }`}
                    >
                      {formCompletion.completed}/{formCompletion.total} filled ({formCompletion.percent}%)
                    </span>
                  </div>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-valuenow={formCompletion.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Required complaint form fields completed"
                  >
                    <div
                      className="progress-fill"
                      style={{ width: `${formCompletion.percent}%` }}
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="prep-name">
                    Name *
                  </label>
                  <input
                    id="prep-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="field-input"
                    maxLength={COMPLAINT_FORM_LIMITS.name}
                    aria-required="true"
                    aria-invalid={Boolean(getFieldError('name'))}
                    aria-describedby={getFieldError('name') ? 'prep-name-error' : undefined}
                    placeholder="e.g., Aarav Sharma"
                    value={draft.complainantName || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, complainantName: e.target.value })
                    }
                  />
                  <FieldError id="prep-name-error" message={getFieldError('name')} />
                </div>

                <div>
                  <label className="field-label" htmlFor="prep-cat">
                    Category *
                  </label>
                  <select
                    id="prep-cat"
                    name="category"
                    className="field-select"
                    aria-required="true"
                    aria-invalid={Boolean(getFieldError('category'))}
                    aria-describedby={getFieldError('category') ? 'prep-cat-error' : undefined}
                    value={draft.category || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, category: e.target.value })
                    }
                  >
                    <option value="">Select a category</option>
                    {COMPLAINT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <FieldError id="prep-cat-error" message={getFieldError('category')} />
                </div>

                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="field-label" htmlFor="prep-subject">
                    Subject *
                  </label>
                  <input
                    id="prep-subject"
                    name="subject"
                    type="text"
                    className="field-input"
                    maxLength={COMPLAINT_FORM_LIMITS.subject}
                    aria-required="true"
                    aria-invalid={Boolean(getFieldError('subject'))}
                    aria-describedby={getFieldError('subject') ? 'prep-subject-error' : undefined}
                    placeholder="e.g., Refund not received for defective laptop"
                    value={draft.subject || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, subject: e.target.value })
                    }
                  />
                  <FieldError id="prep-subject-error" message={getFieldError('subject')} />
                </div>

                <div style={{ gridColumn: '1 / -1' }}>
                  <label
                    className="field-label"
                    htmlFor="prep-summary"
                    style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}
                  >
                    <span>Description *</span>
                    <span style={{ fontWeight: 500, color: 'var(--text-muted)' }}>
                      {String(draft.issueSummary || '').length}/{COMPLAINT_FORM_LIMITS.description}
                    </span>
                  </label>
                  <textarea
                    id="prep-summary"
                    name="description"
                    rows={5}
                    className="field-textarea"
                    maxLength={COMPLAINT_FORM_LIMITS.description}
                    aria-required="true"
                    aria-invalid={Boolean(getFieldError('description'))}
                    aria-describedby={getFieldError('description') ? 'prep-summary-error' : undefined}
                    placeholder="Describe clearly what happened, dates, and prior support tickets..."
                    value={draft.issueSummary || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, issueSummary: e.target.value })
                    }
                  />
                  <FieldError id="prep-summary-error" message={getFieldError('description')} />
                </div>

                <div
                  style={{
                    gridColumn: '1 / -1',
                    borderTop: '1px dashed var(--border)',
                    paddingTop: 12,
                    marginTop: 4,
                  }}
                >
                  <strong style={{ fontSize: '0.9rem' }}>Optional Details</strong>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '3px 0 0' }}>
                    Add the opposite party, reference ID, date, amount, and remedy to make your exported draft more specific.
                  </p>
                </div>

                <div>
                  <label className="field-label" htmlFor="prep-seller">
                    Opposite Party / Company (Optional)
                  </label>
                  <input
                    id="prep-seller"
                    name="sellerName"
                    type="text"
                    className="field-input"
                    maxLength={120}
                    placeholder="e.g., ElectroMart Pvt. Ltd."
                    value={draft.sellerName || ''}
                    aria-invalid={Boolean(getFieldError('sellerName'))}
                    aria-describedby={getFieldError('sellerName') ? 'prep-seller-error' : undefined}
                    onChange={(e) =>
                      setDraft({ ...draft, sellerName: e.target.value })
                    }
                  />
                  <FieldError id="prep-seller-error" message={getFieldError('sellerName')} />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-order">
                    Order / Docket / UTR ID (Optional)
                  </label>
                  <input
                    id="prep-order"
                    name="orderRef"
                    type="text"
                    className="field-input"
                    maxLength={80}
                    placeholder="e.g., INV-2026-9941"
                    value={draft.orderRef || ''}
                    aria-invalid={Boolean(getFieldError('orderRef'))}
                    aria-describedby={getFieldError('orderRef') ? 'prep-order-error' : undefined}
                    onChange={(e) =>
                      setDraft({ ...draft, orderRef: e.target.value })
                    }
                  />
                  <FieldError id="prep-order-error" message={getFieldError('orderRef')} />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-date">
                    Incident / Purchase Date (Optional)
                  </label>
                  <input
                    id="prep-date"
                    name="purchaseDate"
                    type="date"
                    className="field-input"
                    value={draft.purchaseDate || ''}
                    aria-invalid={Boolean(getFieldError('purchaseDate'))}
                    aria-describedby={getFieldError('purchaseDate') ? 'prep-date-error' : undefined}
                    onChange={(e) =>
                      setDraft({ ...draft, purchaseDate: e.target.value })
                    }
                  />
                  <FieldError id="prep-date-error" message={getFieldError('purchaseDate')} />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-amount">
                    Amount Involved (Optional)
                  </label>
                  <input
                    id="prep-amount"
                    name="amount"
                    type="text"
                    className="field-input"
                    maxLength={40}
                    placeholder="e.g., ₹4,999"
                    value={draft.amount || ''}
                    aria-invalid={Boolean(getFieldError('amount'))}
                    aria-describedby={getFieldError('amount') ? 'prep-amount-error' : undefined}
                    onChange={(e) =>
                      setDraft({ ...draft, amount: e.target.value })
                    }
                  />
                  <FieldError id="prep-amount-error" message={getFieldError('amount')} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="field-label" htmlFor="prep-remedy">
                    Remedy Requested (Optional)
                  </label>
                  <input
                    id="prep-remedy"
                    name="remedySought"
                    type="text"
                    className="field-input"
                    maxLength={300}
                    value={draft.remedySought || ''}
                    aria-invalid={Boolean(getFieldError('remedySought'))}
                    aria-describedby={getFieldError('remedySought') ? 'prep-remedy-error' : undefined}
                    onChange={(e) =>
                      setDraft({ ...draft, remedySought: e.target.value })
                    }
                  />
                  <FieldError id="prep-remedy-error" message={getFieldError('remedySought')} />
                </div>
                <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-amber">
                    <BookmarkPlus size={16} /> Save Complaint Draft
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => onNavigate('saved')}
                  >
                    View Saved Drafts ({store.savedDrafts.length})
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignSelf: 'start' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <h4>Live Complaint Draft Preview</h4>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={downloadSummary}
                    >
                      <Download size={14} /> Save .txt
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={copySummary}
                    >
                      <Copy size={14} /> Copy Summary
                    </button>
                  </div>
                </div>
                <div className="draft-preview">{generatedComplaintSummary}</div>
              </div>
            </div>
          </form>

          <div className="card" id="common-documents-checklist" style={{ scrollMarginTop: 90 }}>
            <div className="card-top">
              <div>
                <h3>Commonly Required Documents Checklist</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Gather and tick off these 24 commonly required documents across 8 categories. Your checks are saved offline on this device.
                </p>
              </div>
              <span
                className={`pill ${
                  docProgress.percent === 100 ? 'pill-success' : 'pill-primary'
                }`}
              >
                {docProgress.completed}/{docProgress.total} Ready ({docProgress.percent}%)
              </span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={docProgress.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Document checklist completion"
            >
              <div
                className="progress-fill"
                style={{ width: `${docProgress.percent}%` }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                margin: '14px 0',
              }}
            >
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {DOCUMENT_CHECKLIST_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`tab-pill ${docFilter === f ? 'active' : ''}`}
                    onClick={() => setDocFilter(f)}
                  >
                    {DOCUMENT_CHECKLIST_FILTER_LABELS[f]} ({docFilterCounts[f]})
                  </button>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <input
                  type="search"
                  className="field-input"
                  aria-label="Search commonly required documents"
                  placeholder="Search documents (e.g., invoice, FIR, salary slip)"
                  maxLength={80}
                  value={docQuery}
                  onChange={(e) => setDocQuery(e.target.value)}
                  style={{ flex: '1 1 240px' }}
                />
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={copyDocumentChecklist}
                >
                  <Copy size={14} /> Copy Checklist
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={downloadDocumentChecklist}
                >
                  <Download size={14} /> Save .txt
                </button>
              </div>
            </div>

            <div className="callout-box" style={{ marginBottom: 14, fontSize: '0.83rem' }}>
              <strong>Core</strong> documents are needed for almost every complaint; <strong>Case-specific</strong> documents apply when relevant to your issue. Attach clear copies with your filing and carry originals for verification — never share your PIN, CVV, or OTP.
            </div>

            {visibleDocGroups.length === 0 ? (
              <div
                style={{
                  border: '1px dashed var(--border)',
                  borderRadius: 12,
                  padding: 20,
                  textAlign: 'center',
                }}
              >
                <p style={{ color: 'var(--text-secondary)', marginBottom: 10 }}>
                  No documents match your current filter or search.
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setDocFilter('all');
                    setDocQuery('');
                  }}
                >
                  Show All Documents
                </button>
              </div>
            ) : (
              <div className="grid-2">
                {visibleDocGroups.map((group) => {
                  const gProg = getDocumentChecklistGroupProgress(
                    group,
                    store.prepChecks
                  );
                  return (
                    <div
                      key={group.id}
                      id={guideDomId(group.id)}
                      style={{
                        border: '1px solid var(--border)',
                        borderRadius: 12,
                        padding: 14,
                        background: 'var(--bg-elevated)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        scrollMarginTop: 90,
                        ...(highlightedId === group.id
                          ? {
                              borderColor: 'var(--accent)',
                              boxShadow:
                                '0 0 0 3px var(--accent-soft), var(--shadow-md)',
                            }
                          : {}),
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                          flexWrap: 'wrap',
                        }}
                      >
                        <h4 style={{ margin: 0 }}>{group.category}</h4>
                        <span
                          className={`pill ${
                            gProg.percent === 100 ? 'pill-success' : 'pill-primary'
                          }`}
                        >
                          {gProg.completed}/{gProg.total} ready
                        </span>
                      </div>
                      <p style={{ fontSize: '0.81rem', color: 'var(--text-muted)', margin: 0 }}>
                        {group.whyItMatters}
                      </p>
                      {group.items.map((item) => {
                        const checked = store.prepChecks.includes(item.id);
                        return (
                          <div
                            key={item.id}
                            id={guideDomId(item.id)}
                            style={{
                              scrollMarginTop: 90,
                              borderRadius: 10,
                              ...(highlightedId === item.id
                                ? {
                                    boxShadow:
                                      '0 0 0 3px var(--accent-soft), var(--shadow-md)',
                                  }
                                : {}),
                            }}
                          >
                            <label
                              className={`check-row ${checked ? 'checked' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                aria-label={item.title}
                                onChange={() =>
                                  store.togglePrepCheck(item.id, item.title)
                                }
                                style={{ marginTop: 3, flexShrink: 0 }}
                              />
                              <span
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 4,
                                  flex: 1,
                                  minWidth: 0,
                                }}
                              >
                                <span
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    gap: 8,
                                    flexWrap: 'wrap',
                                  }}
                                >
                                  <strong style={{ fontSize: '0.86rem', lineHeight: 1.35 }}>
                                    {item.title}
                                  </strong>
                                  <span
                                    className={`pill ${
                                      item.essential ? 'pill-primary' : 'pill-accent'
                                    }`}
                                  >
                                    {item.essential ? 'Core' : 'Case-specific'}
                                  </span>
                                </span>
                                <span
                                  style={{
                                    fontSize: '0.8rem',
                                    color: 'var(--text-secondary)',
                                    lineHeight: 1.45,
                                  }}
                                >
                                  {item.detail}
                                </span>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                  {item.format}
                                </span>
                              </span>
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Checklist */}
          <div className="card">
            <div className="card-top">
              <div>
                <h3>Required Information &amp; Evidence Checklist</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Gather these 5 essential groups of information before submitting any complaint.
                </p>
              </div>
              <span className="pill pill-success">{prepPercent}% Ready</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${prepPercent}%` }} />
            </div>

            <div className="grid-2">
              {REQUIRED_INFORMATION.map((group) => (
                <div
                  key={group.id}
                  id={guideDomId(group.id)}
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: 14,
                    background: 'var(--bg-elevated)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    scrollMarginTop: 90,
                    ...(highlightedId === group.id
                      ? {
                          borderColor: 'var(--accent)',
                          boxShadow: '0 0 0 3px var(--accent-soft), var(--shadow-md)',
                        }
                      : {}),
                  }}
                >
                  <h4>{group.category}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>Why it matters:</strong> {group.whyItMatters}
                  </p>
                  {group.items.map((itemText, idx) => {
                    const key = `${group.id}-${idx}`;
                    const checked = store.prepChecks.includes(key);
                    return (
                      <label
                        key={key}
                        className={`check-row ${checked ? 'checked' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => store.togglePrepCheck(key, itemText)}
                          style={{ marginTop: 3 }}
                        />
                        <span style={{ fontSize: '0.86rem' }}>{itemText}</span>
                      </label>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
