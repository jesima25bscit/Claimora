import React, { useEffect } from 'react';
import { Scale, Clock, Lightbulb, CheckCircle2 } from 'lucide-react';
import { CONSUMER_LAWS, DECISION_GUIDES } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';

export function LawsView({ store, onNotify }) {
  useEffect(() => {
    store.recordHistory({
      id: 'view-laws',
      title: 'Consumer Protection Laws & Regulations',
      type: 'Legal Awareness',
      view: 'laws',
      action: 'Studied legal frameworks',
    });
  }, []);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Consumer Protection Laws &amp; Regulations</h2>
          <p className="section-subtitle">
            Educational guides on key statutory rules, digital commerce protections, and filing timelines.
          </p>
        </div>
      </div>

      <div className="grid-2">
        {CONSUMER_LAWS.map((law) => (
          <article key={law.id} className="card">
            <div className="card-top">
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div className="icon-box icon-primary">
                  <Scale size={20} />
                </div>
                <div>
                  <span className="pill pill-primary" style={{ marginBottom: 4 }}>
                    {law.category} � {law.region}
                  </span>
                  <h3>{law.title}</h3>
                </div>
              </div>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              {law.summary}
            </p>

            <div>
              <h4 style={{ marginBottom: 8, fontSize: '0.92rem' }}>Key Protections:</h4>
              <ul className="bullet-list">
                {law.keyTakeaways.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="callout-box" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Clock size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
              <span>
                <strong>Time Window:</strong> {law.timeLimit}
              </span>
            </div>

            <ActionControls
              item={{
                id: law.id,
                type: 'Consumer Law',
                title: law.title,
                summary: law.summary,
                view: 'laws',
              }}
              store={store}
              onNotify={onNotify}
            />
          </article>
        ))}
      </div>
    </div>
  );
}

export function DecisionsView({ store, onNotify, onNavigate }) {
  useEffect(() => {
    store.recordHistory({
      id: 'view-decisions',
      title: 'Informed Decisions Hub',
      type: 'Informed Decisions',
      view: 'decisions',
      action: 'Reviewed decision guides',
    });
  }, []);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Informed Decisions Helper</h2>
          <p className="section-subtitle">
            Compare options side by side before buying or escalating a dispute so you choose the smartest path.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {DECISION_GUIDES.map((guide) => (
          <article key={guide.id} className="card">
            <div className="card-top">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div className="icon-box icon-warning">
                  <Lightbulb size={20} />
                </div>
                <div>
                  <span className="pill pill-warning" style={{ marginBottom: 4 }}>
                    Decision Guide
                  </span>
                  <h3>{guide.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {guide.question}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid-2">
              {guide.options.map((opt, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <h4>{opt.label}</h4>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--success)' }}>Benefits:</strong> {opt.pros}
                  </p>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--danger)' }}>Watch Out:</strong> {opt.risks}
                  </p>
                  <div className="callout-box" style={{ fontSize: '0.84rem' }}>
                    <strong>Takeaway:</strong> {opt.verdict}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="callout-box"
              style={{
                borderLeftColor: 'var(--success)',
                display: 'flex',
                gap: 8,
                alignItems: 'flex-start',
              }}
            >
              <CheckCircle2 size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Recommended Best Practice:</strong> {guide.recommendation}
              </div>
            </div>

            <div className="action-bar">
              <ActionControls
                item={{
                  id: guide.id,
                  type: 'Decision Guide',
                  title: guide.title,
                  summary: guide.recommendation,
                  view: 'decisions',
                }}
                store={store}
                onNotify={onNotify}
                showLearned={false}
              />
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onNavigate('guidance')}
              >
                Go to Complaint Prep
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
