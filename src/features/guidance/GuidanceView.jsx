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
} from 'lucide-react';
import {
  COMPLAINT_STEPS,
  REQUIRED_INFORMATION,
  BEGINNER_PATHS,
  COMPLAINT_CATEGORIES,
} from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';

export function GuidanceView({
  store,
  onNotify,
  onNavigate,
  initialTab = 'steps',
}) {
  const [tab, setTab] = useState(initialTab);
  const [issueType, setIssueType] = useState('defective');
  const [contactedSeller, setContactedSeller] = useState('no');
  const [hasProof, setHasProof] = useState('yes');

  const draft = store.complaintDraft;
  const setDraft = store.updateComplaintDraft;

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    store.recordHistory({
      id: `view-guidance-${tab}`,
      title:
        tab === 'wizard'
          ? 'Where to Begin Wizard'
          : tab === 'prep'
          ? 'Complaint Form & Required Information'
          : 'Step-by-Step Complaint Guidance',
      type: 'Complaint Guidance',
      view: 'guidance',
      action: 'Opened guide',
    });
  }, [tab]);

  const totalChecklistItems = REQUIRED_INFORMATION.reduce(
    (sum, sec) => sum + sec.items.length,
    0
  );
  const checkedCount = store.prepChecks.length;
  const prepPercent = Math.round(
    (checkedCount / Math.max(1, totalChecklistItems)) * 100
  );

  const wizardPlan = BEGINNER_PATHS[issueType] || BEGINNER_PATHS.defective;

  const generatedComplaintSummary = `FORMAL COMPLAINT DRAFT (Prepared with Claimora)
------------------------------------------------------------
1. Complainant Name: ${draft.complainantName || '[Your Full Name]'}
2. Complaint Category: ${draft.category}
3. Subject: ${draft.subject || '[Short Complaint Subject]'}
4. Opposite Party (Seller/Authority): ${draft.sellerName || '[Company / Department Name]'}
5. Reference / Order / Docket ID: ${draft.orderRef || '[Order / Invoice / Docket ID]'}
6. Date of Incident / Purchase: ${draft.purchaseDate || '[DD-MM-YYYY]'}
7. Amount Involved (if applicable): ${draft.amount || '[Amount]'}

DESCRIPTION / FACTS:
${draft.issueSummary || '[Describe clearly what happened, dates, and prior support tickets.]'}

RELIEF / REMEDY SOUGHT:
${draft.remedySought}

SUPPORTING EVIDENCE CHECKLIST:
- Invoice, receipt, or application acknowledgment
- Screenshots of listing, ad, MRP, or chat logs
- Prior written communication / ticket IDs`;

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
    if (!String(draft.complainantName || '').trim()) {
      onNotify?.('Please enter your Name before saving the complaint draft');
      return;
    }
    if (!String(draft.subject || '').trim()) {
      onNotify?.('Please enter a Subject for your complaint draft');
      return;
    }
    if (!String(draft.issueSummary || '').trim()) {
      onNotify?.('Please enter a Description of the issue');
      return;
    }
    const saved = store.saveComplaintDraft(draft);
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
          className={`tab-pill ${tab === 'prep' ? 'active' : ''}`}
          onClick={() => setTab('prep')}
        >
          <FileSpreadsheet size={16} />
          Complaint Form &amp; Prep ({checkedCount}/{totalChecklistItems})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'steps' ? 'active' : ''}`}
          onClick={() => setTab('steps')}
        >
          <ListChecks size={16} />
          6-Step Guidance ({store.completedSteps.length}/6)
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'wizard' ? 'active' : ''}`}
          onClick={() => setTab('wizard')}
        >
          <Compass size={16} />
          Where Do I Begin?
        </button>
      </div>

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
              <article key={step.id} className="card">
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
          <form className="card" onSubmit={handleSaveDraft}>
            <div className="card-top">
              <div>
                <h3>Complaint Preparation Form</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Enter your Name, Category, Subject, and Description to save a complaint draft offline or export it.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  store.resetComplaintDraft();
                  onNotify?.('Complaint form cleared');
                }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="grid-2">
              <div className="form-grid" style={{ gridColumn: 'span 1' }}>
                <div>
                  <label className="field-label" htmlFor="prep-name">
                    Name *
                  </label>
                  <input
                    id="prep-name"
                    className="field-input"
                    placeholder="e.g., Aarav Sharma"
                    value={draft.complainantName}
                    onChange={(e) =>
                      setDraft({ ...draft, complainantName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-cat">
                    Category *
                  </label>
                  <select
                    id="prep-cat"
                    className="field-select"
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({ ...draft, category: e.target.value })
                    }
                  >
                    {COMPLAINT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="field-label" htmlFor="prep-subject">
                    Subject *
                  </label>
                  <input
                    id="prep-subject"
                    className="field-input"
                    placeholder="e.g., Refund not received for defective laptop"
                    value={draft.subject || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, subject: e.target.value })
                    }
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="field-label" htmlFor="prep-summary">
                    Description *
                  </label>
                  <textarea
                    id="prep-summary"
                    rows={4}
                    className="field-textarea"
                    placeholder="Describe what happened, dates, and prior ticket IDs..."
                    value={draft.issueSummary}
                    onChange={(e) =>
                      setDraft({ ...draft, issueSummary: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-seller">
                    Opposite Party / Company (Optional)
                  </label>
                  <input
                    id="prep-seller"
                    className="field-input"
                    placeholder="e.g., ElectroMart Pvt. Ltd."
                    value={draft.sellerName}
                    onChange={(e) =>
                      setDraft({ ...draft, sellerName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-order">
                    Order / Docket / UTR ID (Optional)
                  </label>
                  <input
                    id="prep-order"
                    className="field-input"
                    placeholder="e.g., INV-2026-9941"
                    value={draft.orderRef}
                    onChange={(e) =>
                      setDraft({ ...draft, orderRef: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-date">
                    Incident / Purchase Date
                  </label>
                  <input
                    id="prep-date"
                    type="date"
                    className="field-input"
                    value={draft.purchaseDate}
                    onChange={(e) =>
                      setDraft({ ...draft, purchaseDate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="prep-amount">
                    Amount Involved
                  </label>
                  <input
                    id="prep-amount"
                    className="field-input"
                    placeholder="e.g., ₹4,999"
                    value={draft.amount}
                    onChange={(e) =>
                      setDraft({ ...draft, amount: e.target.value })
                    }
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="field-label" htmlFor="prep-remedy">
                    Remedy Requested
                  </label>
                  <input
                    id="prep-remedy"
                    className="field-input" maxLength={300}
                    value={draft.remedySought}
                    onChange={(e) =>
                      setDraft({ ...draft, remedySought: e.target.value })
                    }
                  />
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: 14,
                    background: 'var(--bg-elevated)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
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
