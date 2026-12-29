import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck,
  CheckSquare,
  Users,
  Search,
  ArrowRight,
  Scale,
  Lightbulb,
  HelpCircle,
  Landmark,
} from 'lucide-react';
import {
  CONSUMER_RIGHTS,
  CITIZEN_RIGHTS,
  CONSUMER_RESPONSIBILITIES,
  CITIZEN_RESPONSIBILITIES,
} from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';
import {
  CITIZEN_RIGHT_GROUPS,
  filterCitizenRights,
  findCitizenRight,
  getCitizenRightCounts,
  resolveRightsTab,
} from './rightsLogic';

const DEFAULT_TAB = 'citizen-rights';

export function RightsView({
  store,
  onNotify,
  onNavigate,
  focusItemId = null,
  initialTab,
}) {
  const initialCitizenFocus = findCitizenRight(CITIZEN_RIGHTS, focusItemId);
  const [tab, setTab] = useState(() =>
    initialCitizenFocus
      ? 'citizen-rights'
      : resolveRightsTab(initialTab || DEFAULT_TAB)
  );
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('all');
  const [highlightedId, setHighlightedId] = useState(
    initialCitizenFocus ? initialCitizenFocus.id : null
  );

  useEffect(() => {
    if (!initialCitizenFocus) {
      store.recordHistory({
        id: 'view-rights',
        title: 'Citizen & Consumer Rights and Responsibilities',
        type: 'Legal Rights',
        view: 'rights',
        action: 'Explored rights & duties',
      });
    }
  }, []);

  useEffect(() => {
    const target = findCitizenRight(CITIZEN_RIGHTS, focusItemId);
    if (!target) return;
    setTab('citizen-rights');
    setQuery('');
    setGroupFilter('all');
    setHighlightedId(target.id);
    store.recordHistory({
      id: target.id,
      title: target.title,
      type: 'Citizen Right',
      view: 'rights',
      action: 'Opened citizen right',
    });

    const timer = setTimeout(() => {
      const el = document.getElementById(`right-card-${target.id}`);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [focusItemId]);

  const groupCounts = useMemo(
    () => getCitizenRightCounts(CITIZEN_RIGHTS),
    []
  );

  const filteredCitizenRights = useMemo(
    () =>
      tab === 'citizen-rights'
        ? filterCitizenRights(CITIZEN_RIGHTS, { query, group: groupFilter })
        : [],
    [tab, query, groupFilter]
  );

  const configMap = {
    'citizen-rights': {
      list: filteredCitizenRights,
      itemType: 'Citizen Right',
      pillClass: 'pill-primary',
    },
    'consumer-rights': {
      list: CONSUMER_RIGHTS,
      itemType: 'Consumer Right',
      pillClass: 'pill-primary',
    },
    responsibilities: {
      list: [...CITIZEN_RESPONSIBILITIES, ...CONSUMER_RESPONSIBILITIES],
      itemType: 'Responsibility',
      pillClass: 'pill-success',
    },
  };

  const active = configMap[tab] || configMap[DEFAULT_TAB];
  const isCitizenTab = tab === 'citizen-rights';
  const hasActiveFilters = query.trim().length > 0 || groupFilter !== 'all';

  const resetFilters = () => {
    setQuery('');
    setGroupFilter('all');
    setHighlightedId(null);
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Know Your Legal Rights</h2>
          <p className="section-subtitle">
            Basic citizen rights explained in simple language — what each right means, an everyday example, what you can do, and where to get help.
          </p>
        </div>
        {onNavigate && (
          <div className="rights-header-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onNavigate('support')}
            >
              <HelpCircle size={15} /> Free Help &amp; Helplines
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate('guidance', 'prep')}
            >
              Prepare a Complaint <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>

      <div className="tab-row" role="tablist" aria-label="Rights sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'citizen-rights'}
          className={`tab-pill ${tab === 'citizen-rights' ? 'active' : ''}`}
          onClick={() => {
            setTab('citizen-rights');
            setHighlightedId(null);
          }}
        >
          <Users size={16} />
          Basic Citizen Rights ({CITIZEN_RIGHTS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'consumer-rights'}
          className={`tab-pill ${tab === 'consumer-rights' ? 'active' : ''}`}
          onClick={() => {
            setTab('consumer-rights');
            setHighlightedId(null);
          }}
        >
          <ShieldCheck size={16} />
          Consumer Rights ({CONSUMER_RIGHTS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'responsibilities'}
          className={`tab-pill ${tab === 'responsibilities' ? 'active' : ''}`}
          onClick={() => {
            setTab('responsibilities');
            setHighlightedId(null);
          }}
        >
          <CheckSquare size={16} />
          Legal Responsibilities (
          {CITIZEN_RESPONSIBILITIES.length + CONSUMER_RESPONSIBILITIES.length})
        </button>
      </div>

      {isCitizenTab && (
        <div className="rights-citizen-wrap">
          <div className="rights-intro-card">
            <div className="rights-intro-icon" aria-hidden="true">
              <Scale size={26} />
            </div>
            <div>
              <span className="pill pill-accent">Plain-Language Guide</span>
              <h3>What is a citizen right?</h3>
              <p>
                A right is a protection the law gives you. The Constitution of India guarantees Fundamental Rights so every person is treated with dignity — covering equality, freedom of speech and belief, personal safety, education, and the right to go to court.
              </p>
              <p className="rights-intro-note">
                Some rights protect every person in India, while others (like Article 19 freedoms) apply specifically to citizens. Rights are not unlimited: reasonable limits protect public order, safety, and others&apos; rights. Rights go hand in hand with duties. This page is general legal awareness, not personal legal advice.
              </p>
            </div>
          </div>

          <div className="rights-filter-panel card">
            <div className="rights-filter-top">
              <div className="search-bar-wrap rights-search-wrap">
                <Search size={16} className="search-icon" aria-hidden="true" />
                <input
                  type="search"
                  className="search-input"
                  aria-label="Search basic citizen rights"
                  placeholder="Search a right or situation (e.g. arrest, speech, school, privacy)..."
                  maxLength={100}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={resetFilters}
                >
                  Clear Filters
                </button>
              )}
            </div>

            <div
              className="tab-row rights-group-row"
              role="group"
              aria-label="Filter citizen rights by topic"
            >
              {CITIZEN_RIGHT_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={groupFilter === group.id}
                  className={`tab-pill rights-group-chip ${groupFilter === group.id ? 'active' : ''}`}
                  onClick={() => setGroupFilter(group.id)}
                >
                  {group.label} ({groupCounts[group.id] ?? 0})
                </button>
              ))}
            </div>

            <p className="rights-filter-meta" aria-live="polite">
              Showing {filteredCitizenRights.length} of {CITIZEN_RIGHTS.length} basic citizen rights
              {groupFilter !== 'all'
                ? ` in ${CITIZEN_RIGHT_GROUPS.find((g) => g.id === groupFilter)?.label}`
                : ''}
              {query.trim() ? ` matching "${query.trim()}"` : ''}
            </p>
          </div>

          {filteredCitizenRights.length === 0 ? (
            <div className="card empty-state">
              <h3>No matching citizen rights found</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Try simpler words like <strong>police</strong>, <strong>arrest</strong>, <strong>speech</strong>, <strong>religion</strong>, <strong>school</strong>, or <strong>Article 21</strong>.
              </p>
              <div className="rights-empty-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={resetFilters}
                >
                  Show All Citizen Rights
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-2">
              {filteredCitizenRights.map((entry) => (
                <article
                  key={entry.id}
                  id={`right-card-${entry.id}`}
                  className={`card rights-card ${highlightedId === entry.id ? 'rights-card-highlight' : ''}`}
                >
                  <div className="card-top">
                    <span className={`pill ${active.pillClass}`}>
                      {entry.badge}
                    </span>
                    {entry.legalBasis && (
                      <span className="rights-legal-ref">{entry.legalBasis}</span>
                    )}
                  </div>

                  <h3>{entry.title}</h3>

                  {entry.appliesTo && (
                    <p className="rights-applies-line">
                      <strong>Who is protected:</strong> {entry.appliesTo}
                    </p>
                  )}

                  <div className="callout-box rights-simple-box">
                    <div className="rights-simple-label">
                      <Lightbulb size={14} aria-hidden="true" />
                      <strong>In simple words</strong>
                    </div>
                    <p>{entry.inSimpleWords}</p>
                  </div>

                  {Array.isArray(entry.keyPoints) && entry.keyPoints.length > 0 && (
                    <div>
                      <p className="rights-list-title">
                        What this means in daily life
                      </p>
                      <ul className="bullet-list">
                        {entry.keyPoints.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div
                    className="callout-box"
                    style={{ borderLeftColor: 'var(--success)' }}
                  >
                    <strong>What you can do:</strong> {entry.actionTip}
                  </div>

                  {entry.whereToSeekHelp && (
                    <p className="rights-help-line">
                      <HelpCircle size={15} aria-hidden="true" />
                      <span>
                        <strong>Where to get help:</strong> {entry.whereToSeekHelp}
                      </span>
                    </p>
                  )}

                  <details className="rights-more-details">
                    <summary>Full legal explanation &amp; real-world example</summary>
                    <div className="rights-more-body">
                      <p>
                        <strong>Overview:</strong> {entry.summary}
                      </p>
                      <p>{entry.details}</p>
                      <p>
                        <strong>Real-world example:</strong> {entry.example}
                      </p>
                    </div>
                  </details>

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
          )}

          {onNavigate && (
            <div className="rights-help-strip">
              <div>
                <Landmark size={20} aria-hidden="true" />
                <div>
                  <strong>Need help taking action on a right?</strong>
                  <span>
                    Call 15100 (free legal aid), 112 (emergency), or explore official support contacts.
                  </span>
                </div>
              </div>
              <div className="rights-help-strip-btns">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onNavigate('definitions')}
                >
                  Plain Legal Terms
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onNavigate('support')}
                >
                  Support Directory
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onNavigate('guidance', 'steps')}
                >
                  6-Step Guidance <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'responsibilities' && (
        <div className="callout-box rights-duty-note">
          <strong>Fundamental Duties (Article 51A):</strong> Alongside rights, the Constitution reminds citizens to respect the Constitution and national symbols, promote harmony, safeguard public property, protect the environment, and follow lawful civic rules.
        </div>
      )}

      {!isCitizenTab && (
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
      )}
    </div>
  );
}
