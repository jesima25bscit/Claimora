import React, { useState } from 'react';
import {
  Bookmark,
  History,
  Trash2,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Edit3,
} from 'lucide-react';

export function SavedHistoryView({ store, onNavigate, onNotify }) {
  const [tab, setTab] = useState('drafts');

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
            <div className="grid-2">
              {store.savedDrafts.map((d) => (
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
                        onNotify?.(`Deleted draft "${d.subject}"`);
                      }}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </article>
              ))}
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
                    <label className="field-label" htmlFor={`note-${item.id}`}>
                      Personal Reference Note (auto-saved offline)
                    </label>
                    <textarea
                      id={`note-${item.id}`}
                      rows={2}
                      className="field-textarea"
                      placeholder="Add case number, order ID, or reminder..." maxLength={500}
                      value={item.note || ''}
                      onChange={(e) => store.updateSavedNote(item.id, e.target.value)}
                    />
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
