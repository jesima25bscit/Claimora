import React, { useState } from 'react';
import {
  Bookmark,
  History,
  Trash2,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Edit3,
  Copy,
  Search,
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  SAVED_DRAFT_SORT_OPTIONS,
  filterAndSortSavedDrafts,
  getSavedDraftDetails,
  formatSavedDraftText,
} from './savedDraftsLogic';
import { FieldError } from '../../components/common/FieldError';
import { MAX_NOTE_LENGTH, validateSavedNote } from '../../utils/formValidation';

export function SavedHistoryView({ store, onNavigate, onNotify }) {
  const [tab, setTab] = useState('drafts');
  const [draftQuery, setDraftQuery] = useState('');
  const [draftSort, setDraftSort] = useState('newest');
  const [expandedDraftId, setExpandedDraftId] = useState(null);

  const formatTime = (iso) => {
    try {
      return new Date(iso).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  const formatFullDate = (iso) => {
    try {
      return new Date(iso).toLocaleString();
    } catch {
      return '';
    }
  };

  const copySavedDraftText = async (draft) => {
    try {
      await navigator.clipboard.writeText(formatSavedDraftText(draft));
      onNotify?.('Saved complaint draft copied to clipboard');
    } catch {
      onNotify?.('Use View Full Record to select and copy the details');
    }
  };

  const visibleDrafts = filterAndSortSavedDrafts(store.savedDrafts, {
    query: draftQuery,
    sort: draftSort,
  });

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Saved Information, Drafts &amp; History</h2>
          <p className="section-subtitle">
            Revisit your saved complaint drafts, bookmarked legal information, and learning records.
          </p>
        </div>
      </div>

      <div className="tab-row">
        <button
          type="button"
          className={`tab-pill ${tab === 'drafts' ? 'active' : ''}`}
          onClick={() => setTab('drafts')}
        >
          <FileSpreadsheet size={16} />
          Saved Drafts ({store.savedDrafts.length})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'saved' ? 'active' : ''}`}
          onClick={() => setTab('saved')}
        >
          <Bookmark size={16} />
          Saved Legal Info ({store.savedItems.length})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'history' ? 'active' : ''}`}
          onClick={() => setTab('history')}
        >
          <History size={16} />
          Learning History ({store.history.length})
        </button>
      </div>

      {/* SAVED COMPLAINT DRAFTS */}
      {tab === 'drafts' && (
        <div>
          {store.savedDrafts.length === 0 ? (
            <div className="card">
              <h3>No saved complaint drafts yet</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Use the Complaint Preparation Form to create and save complaint
                drafts offline for your records.
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onNavigate('guidance', 'prep')}
                >
                  Create Complaint Draft <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                className="card"
                style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}
              >
                <div style={{ position: 'relative', flex: '1 1 220px' }}>
                  <Search
                    size={16}
                    style={{
                      position: 'absolute',
                      left: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                    }}
                  />
                  <input
                    type="search"
                    className="field-input"
                    style={{ paddingLeft: 36, paddingRight: 34 }}
                    placeholder="Search saved drafts by subject, party, ID, or facts..."
                    aria-label="Search saved drafts"
                    maxLength={160}
                    value={draftQuery}
                    onChange={(e) => setDraftQuery(e.target.value)}
                  />
                  {draftQuery && (
                    <button
                      type="button"
                      aria-label="Clear saved draft search"
                      onClick={() => setDraftQuery('')}
                      style={{
                        position: 'absolute',
                        right: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: 4,
                      }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
                <select
                  className="field-select"
                  style={{ width: 'auto', minWidth: 150 }}
                  aria-label="Sort saved drafts by date"
                  value={draftSort}
                  onChange={(e) => setDraftSort(e.target.value)}
                >
                  {SAVED_DRAFT_SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <span className="pill pill-accent">
                  {visibleDrafts.length} of {store.savedDrafts.length} drafts
                </span>
              </div>

              {visibleDrafts.length === 0 ? (
                <div className="card">
                  <h3>No saved drafts match your search</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Try a different keyword, or clear the search to view all saved drafts.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setDraftQuery('')}
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="grid-2">
                  {visibleDrafts.map((d) => {
                    const expanded = expandedDraftId === d.id;
                    return (
                      <article key={d.id} className="card">
                        <div className="card-top">
                          <div>
                            <span className="pill pill-accent" style={{ marginBottom: 6 }}>
                              {d.category}
                            </span>
                            <h3>{d.subject}</h3>
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {formatTime(d.savedAt)}
                          </span>
                        </div>

                        <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                          <strong>Complainant:</strong> {d.complainantName || '-'}
                          {d.sellerName ? `  Against: ${d.sellerName}` : ''}
                          {d.amount ? `  Amount: ${d.amount}` : ''}
                        </div>

                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          {d.issueSummary}
                        </p>

                        <div className="action-bar">
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setExpandedDraftId(expanded ? null : d.id)}
                          >
                            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            {expanded ? 'Hide Full Record' : 'View Full Record'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => copySavedDraftText(d)}
                          >
                            <Copy size={14} /> Copy .txt
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              store.loadDraftIntoForm(d);
                              onNavigate('guidance', 'prep');
                              onNotify?.(`Loaded "${d.subject}" into Complaint Form`);
                            }}
                          >
                            <Edit3 size={14} /> Open in Form
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            style={{ color: 'var(--danger)' }}
                            onClick={() => {
                              store.deleteComplaintDraft(d.id);
                              if (expanded) setExpandedDraftId(null);
                              onNotify?.(`Deleted draft "${d.subject}"`);
                            }}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>

                        {expanded && (
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 8,
                              marginTop: 12,
                              padding: 12,
                              borderRadius: 12,
                              background: 'var(--bg)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            <div
                              style={{
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                color: 'var(--text-muted)',
                              }}
                            >
                              Full Saved Record
                            </div>
                            {getSavedDraftDetails(d).map((f) => (
                              <div
                                key={f.key}
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(120px, 38%) 1fr',
                                  gap: 8,
                                  fontSize: '0.86rem',
                                }}
                              >
                                <strong style={{ color: 'var(--text-secondary)' }}>
                                  {f.label}
                                </strong>
                                <span
                                  style={{
                                    color: f.filled ? undefined : 'var(--text-muted)',
                                    whiteSpace: 'pre-wrap',
                                  }}
                                >
                                  {f.value}
                                </span>
                              </div>
                            ))}
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                              Saved: {formatFullDate(d.savedAt)}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SAVED LEGAL BOOKMARKS */}
      {tab === 'saved' && (
        <div>
          {store.savedItems.length === 0 ? (
            <div className="card">
              <h3>No saved legal information yet</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Click the <strong>Save</strong> button on any Right, Complaint Category,
                Legal Definition, Document Template, FAQ, or Helpline to keep it here.
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onNavigate('rights')}
                >
                  Browse Rights &amp; Duties <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-2">
              {store.savedItems.map((item) => (
                <article key={item.id} className="card">
                  <div className="card-top">
                    <div>
                      <span className="pill pill-accent" style={{ marginBottom: 6 }}>
                        {item.type}
                      </span>
                      <h3>{item.title}</h3>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Saved {formatTime(item.savedAt)}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {item.summary}
                  </p>

                  <div>
                    <label
                      className="field-label"
                      htmlFor={`note-${item.id}`}
                      style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}
                    >
                      <span>Personal Reference Note (auto-saved offline)</span>
                      <span style={{ fontWeight: 500, color: 'var(--text-muted)' }}>
                        {String(item.note || '').length}/{MAX_NOTE_LENGTH}
                      </span>
                    </label>
                    <textarea
                      id={`note-${item.id}`}
                      rows={2}
                      className="field-textarea"
                      placeholder="Add case number, order ID, or reminder..."
                      maxLength={MAX_NOTE_LENGTH}
                      value={item.note || ''}
                      aria-invalid={Boolean(validateSavedNote(item.note))}
                      aria-describedby={
                        validateSavedNote(item.note)
                          ? `note-${item.id}-error`
                          : `note-${item.id}-hint`
                      }
                      onChange={(e) => store.updateSavedNote(item.id, e.target.value)}
                    />
                    <FieldError
                      id={`note-${item.id}-error`}
                      message={validateSavedNote(item.note)}
                    />
                    {!validateSavedNote(item.note) && (
                      <p id={`note-${item.id}-hint`} className="field-hint">
                        Notes stay on this device and are never sent anywhere.
                      </p>
                    )}
                  </div>

                  <div className="action-bar">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onNavigate(item.view || 'dashboard', item.id)}
                    >
                      Open Topic <ArrowRight size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ color: 'var(--danger)' }}
                      onClick={() => {
                        store.toggleSaveItem(item);
                        onNotify?.(`Removed "${item.title}"`);
                      }}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* LEARNING & ACTIVITY HISTORY */}
      {tab === 'history' && (
        <div className="card">
          <div className="card-top">
            <div>
              <h3>Learning &amp; Draft History Log</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Tracks {store.learnedIds.length} completed topics,{' '}
                {store.savedDrafts.length} saved drafts, and{' '}
                {store.completedSteps.length} guidance steps.
              </p>
            </div>
            {store.history.length > 0 && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  store.clearHistory();
                  onNotify?.('Learning history log cleared');
                }}
              >
                <Trash2 size={14} /> Clear Log
              </button>
            )}
          </div>

          {store.history.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>
              Your history is currently empty. Topics you explore and drafts you save will appear here automatically.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {store.history.map((h, i) => (
                <div
                  key={`${h.id}-${h.timestamp}-${i}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '10px 14px',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    background: 'var(--bg)',
                    cursor: 'pointer',
                  }}
                  onClick={() => onNavigate(h.view || 'dashboard', h.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={16} color="var(--success)" />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                        {h.title}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {h.action}  {h.type}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {formatTime(h.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
