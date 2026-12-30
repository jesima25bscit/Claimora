import React, { useState, useEffect, useMemo } from 'react';
import { FileText, Copy, Download } from 'lucide-react';
import { LEGAL_DOCUMENT_TEMPLATES } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';
import { FieldError } from '../../components/common/FieldError';
import { validateQuickFillFields } from '../../utils/formValidation';

export function DocumentsView({ store, onNotify }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDocId, setSelectedDocId] = useState(LEGAL_DOCUMENT_TEMPLATES[0].id);
  const [quickFill, setQuickFill] = useState({
    yourName: store.session && !store.session.isGuest ? store.session.name : '',
    yourPhone: '',
    orderOrRef: '',
    amount: '',
  });

  useEffect(() => {
    store.recordHistory({
      id: 'view-documents',
      title: 'Legal Documents & Letter Templates',
      type: 'Legal Document',
      view: 'documents',
      action: 'Browsed templates',
    });
  }, []);

  const categories = useMemo(() => {
    const s = new Set(LEGAL_DOCUMENT_TEMPLATES.map((d) => d.category));
    return ['All', ...Array.from(s)];
  }, []);

  const filteredDocs = useMemo(() => {
    if (selectedCategory === 'All') return LEGAL_DOCUMENT_TEMPLATES;
    return LEGAL_DOCUMENT_TEMPLATES.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const activeDoc =
    filteredDocs.find((d) => d.id === selectedDocId) || filteredDocs[0];

  const quickFillValidation = validateQuickFillFields(quickFill);
  const quickFillErrors = quickFillValidation.errors;

  const personalizedText = useMemo(() => {
    if (!activeDoc) return '';
    let text = activeDoc.templateText;
    const safe = (key) =>
      !quickFillErrors[key] ? String(quickFill[key] || '').trim() : '';
    if (safe('yourName')) {
      text = text.replaceAll('[YOUR_NAME]', safe('yourName'));
    }
    if (safe('yourPhone')) {
      text = text.replaceAll('[YOUR_PHONE]', safe('yourPhone'));
    }
    if (safe('orderOrRef')) {
      text = text
        .replaceAll('[ORDER_ID]', safe('orderOrRef'))
        .replaceAll('[BILL_NO]', safe('orderOrRef'))
        .replaceAll('[UTR_NUMBER]', safe('orderOrRef'))
        .replaceAll('[DOCKET_NO]', safe('orderOrRef'));
    }
    if (safe('amount')) {
      text = text.replaceAll('[AMOUNT]', safe('amount'));
    }
    return text.replaceAll('[TODAY_DATE]', new Date().toLocaleDateString());
  }, [activeDoc, quickFill, quickFillErrors]);

  const warnIfInvalid = () => {
    if (!quickFillValidation.valid) {
      onNotify?.('Some auto-fill fields need fixing; those placeholders will stay blank in your letter.');
    }
  };

  const copyTemplate = async () => {
    warnIfInvalid();
    try {
      await navigator.clipboard.writeText(personalizedText);
      onNotify?.(`Copied "${activeDoc.title}"`);
    } catch {
      onNotify?.('Select and copy the template text below');
    }
  };

  const downloadTemplate = () => {
    warnIfInvalid();
    try {
      const blob = new Blob([personalizedText], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeDoc.id}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      onNotify?.(`Downloaded ${activeDoc.id}.txt`);
    } catch {
      onNotify?.('Copy the template text below');
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Legal Documents &amp; Sample Letters</h2>
          <p className="section-subtitle">
            Ready-to-use complaint letter templates. Fill in your details, copy, or download as a text file.
          </p>
        </div>
      </div>

      <div className="tab-row">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tab-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            <FileText size={14} />
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filteredDocs.map((doc) => {
            const selected = activeDoc?.id === doc.id;
            return (
              <div
                key={doc.id}
                className="card card-interactive"
                style={{
                  borderColor: selected ? 'var(--primary)' : 'var(--border)',
                  background: selected ? 'var(--primary-soft)' : 'var(--bg-elevated)',
                }}
                onClick={() => setSelectedDocId(doc.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedDocId(doc.id);
                }}
              >
                <div className="card-top">
                  <span className="pill pill-primary">{doc.category}</span>
                </div>
                <h3>{doc.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {doc.summary}
                </p>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <strong>Fields needed:</strong> {doc.fieldsNeeded}
                </div>
                <ActionControls
                  item={{
                    id: doc.id,
                    type: 'Legal Document',
                    title: doc.title,
                    summary: doc.summary,
                    view: 'documents',
                  }}
                  store={store}
                  onNotify={onNotify}
                  showLearned={false}
                />
              </div>
            );
          })}
        </div>

        {activeDoc && (
          <div className="card">
            <h3>Template Preview: {activeDoc.title}</h3>
            <div className="form-grid">
              <div>
                <label className="field-label" htmlFor="doc-name">
                  Your Name (Optional)
                </label>
                <input
                  id="doc-name"
                  className="field-input"
                  placeholder="Optional auto-fill"
                  maxLength={80}
                  value={quickFill.yourName}
                  aria-invalid={Boolean(quickFillErrors.yourName)}
                  aria-describedby={quickFillErrors.yourName ? 'doc-name-error' : undefined}
                  onChange={(e) =>
                    setQuickFill({ ...quickFill, yourName: e.target.value })
                  }
                />
                <FieldError id="doc-name-error" message={quickFillErrors.yourName} />
              </div>
              <div>
                <label className="field-label" htmlFor="doc-phone">
                  Phone Number (Optional)
                </label>
                <input
                  id="doc-phone"
                  className="field-input"
                  type="tel"
                  inputMode="tel"
                  placeholder="e.g., +91 98765 43210"
                  maxLength={30}
                  value={quickFill.yourPhone}
                  aria-invalid={Boolean(quickFillErrors.yourPhone)}
                  aria-describedby={quickFillErrors.yourPhone ? 'doc-phone-error' : 'doc-phone-hint'}
                  onChange={(e) =>
                    setQuickFill({ ...quickFill, yourPhone: e.target.value })
                  }
                />
                <FieldError id="doc-phone-error" message={quickFillErrors.yourPhone} />
                {!quickFillErrors.yourPhone && (
                  <p id="doc-phone-hint" className="field-hint">7 to 15 digits; spaces and + are fine.</p>
                )}
              </div>
              <div>
                <label className="field-label" htmlFor="doc-ref">
                  Order / Bill / UTR No. (Optional)
                </label>
                <input
                  id="doc-ref"
                  className="field-input"
                  placeholder="e.g., INV-2026-9941"
                  maxLength={80}
                  value={quickFill.orderOrRef}
                  aria-invalid={Boolean(quickFillErrors.orderOrRef)}
                  aria-describedby={quickFillErrors.orderOrRef ? 'doc-ref-error' : undefined}
                  onChange={(e) =>
                    setQuickFill({ ...quickFill, orderOrRef: e.target.value })
                  }
                />
                <FieldError id="doc-ref-error" message={quickFillErrors.orderOrRef} />
              </div>
              <div>
                <label className="field-label" htmlFor="doc-amount">
                  Disputed Amount (Optional)
                </label>
                <input
                  id="doc-amount"
                  className="field-input"
                  placeholder="e.g., INR 12,500"
                  maxLength={40}
                  value={quickFill.amount}
                  aria-invalid={Boolean(quickFillErrors.amount)}
                  aria-describedby={quickFillErrors.amount ? 'doc-amount-error' : undefined}
                  onChange={(e) =>
                    setQuickFill({ ...quickFill, amount: e.target.value })
                  }
                />
                <FieldError id="doc-amount-error" message={quickFillErrors.amount} />
              </div>
            </div>
            <p className="field-hint">
              Left blank or invalid optional fields stay as placeholders in your letter.
            </p>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={copyTemplate}
              >
                <Copy size={14} /> Copy Letter
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={downloadTemplate}
              >
                <Download size={14} /> Download .txt
              </button>
            </div>

            <div className="draft-preview">{personalizedText}</div>
          </div>
        )}
      </div>
    </div>
  );
}
