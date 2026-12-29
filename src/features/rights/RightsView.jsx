import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckSquare, Users } from 'lucide-react';
import {
  CONSUMER_RIGHTS,
  CITIZEN_RIGHTS,
  CONSUMER_RESPONSIBILITIES,
  CITIZEN_RESPONSIBILITIES,
} from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';

export function RightsView({ store, onNotify }) {
  const [tab, setTab] = useState('consumer-rights');

  useEffect(() => {
    store.recordHistory({
      id: 'view-rights',
      title: 'Citizen & Consumer Rights and Responsibilities',
      type: 'Legal Rights',
      view: 'rights',
      action: 'Explored rights & duties',
    });
  }, []);

  const configMap = {
    'consumer-rights': {
      list: CONSUMER_RIGHTS,
      itemType: 'Consumer Right',
      pillClass: 'pill-primary',
    },
    'citizen-rights': {
      list: CITIZEN_RIGHTS,
      itemType: 'Citizen Right',
      pillClass: 'pill-accent',
    },
    responsibilities: {
      list: [...CITIZEN_RESPONSIBILITIES, ...CONSUMER_RESPONSIBILITIES],
      itemType: 'Responsibility',
      pillClass: 'pill-success',
    },
  };

  const active = configMap[tab] || configMap['consumer-rights'];

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Know Your Rights &amp; Responsibilities</h2>
          <p className="section-subtitle">
            Understand basic citizen rights, consumer protections, and the legal responsibilities that safeguard every claim.
          </p>
        </div>
      </div>

      <div className="tab-row">
        <button
          type="button"
          className={`tab-pill ${tab === 'consumer-rights' ? 'active' : ''}`}
          onClick={() => setTab('consumer-rights')}
        >
          <ShieldCheck size={16} />
          Consumer Rights ({CONSUMER_RIGHTS.length})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'citizen-rights' ? 'active' : ''}`}
          onClick={() => setTab('citizen-rights')}
        >
          <Users size={16} />
          Citizen Rights ({CITIZEN_RIGHTS.length})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'responsibilities' ? 'active' : ''}`}
          onClick={() => setTab('responsibilities')}
        >
          <CheckSquare size={16} />
          Legal Responsibilities (
          {CITIZEN_RESPONSIBILITIES.length + CONSUMER_RESPONSIBILITIES.length})
        </button>
      </div>

      <div className="grid-2">
        {active.list.map((entry) => (
          <article key={entry.id} className="card">
            <div className="card-top">
              <div>
                <span
                  className={`pill ${active.pillClass}`}
                  style={{ marginBottom: 8 }}
                >
                  {entry.badge}
                </span>
                <h3>{entry.title}</h3>
              </div>
            </div>

            <p style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
              {entry.summary}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {entry.details}
            </p>

            <div className="callout-box">
              <strong>Real-World Example:</strong> {entry.example}
            </div>

            <div className="callout-box" style={{ borderLeftColor: 'var(--success)' }}>
              <strong>Action Tip:</strong> {entry.actionTip}
            </div>

            <ActionControls
              item={{
                id: entry.id,
                type: active.itemType,
                title: entry.title,
                summary: entry.summary,
                view: 'rights',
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
