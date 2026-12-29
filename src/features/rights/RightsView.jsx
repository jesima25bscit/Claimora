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
  CITIZEN_DUTY_GROUPS,
  CITIZEN_RIGHT_GROUPS,
  filterCitizenResponsibilities,
  filterCitizenRights,
  findCitizenResponsibility,
  findCitizenRight,
  getCitizenResponsibilityCounts,
  getCitizenRightCounts,
  resolveRightsTarget,
  resolveRightsTab,
} from './rightsLogic';

const DEFAULT_TAB = 'citizen-rights';

const TARGET_COLLECTIONS = {
  citizenRights: CITIZEN_RIGHTS,
  citizenResponsibilities: CITIZEN_RESPONSIBILITIES,
  consumerRights: CONSUMER_RIGHTS,
  consumerResponsibilities: CONSUMER_RESPONSIBILITIES,
};

function cardDomId(id) {
  return String(id || '').startsWith('cresp-')
    ? `duty-card-${id}`
    : `right-card-${id}`;
}

function getHistoryInfo(id) {
  const citizenRight = findCitizenRight(CITIZEN_RIGHTS, id);
  if (citizenRight) {
    return {
      title: citizenRight.title,
      type: 'Citizen Right',
      action: 'Opened citizen right',
    };
  }
  const citizenDuty = findCitizenResponsibility(CITIZEN_RESPONSIBILITIES, id);
  if (citizenDuty) {
    return {
      title: citizenDuty.title,
      type: 'Responsibility',
      action: 'Opened citizen responsibility',
    };
  }
  const consumerRight = CONSUMER_RIGHTS.find((r) => r && r.id === id);
  if (consumerRight) {
    return {
      title: consumerRight.title,
      type: 'Consumer Right',
      action: 'Opened consumer right',
    };
  }
  const consumerDuty = CONSUMER_RESPONSIBILITIES.find((r) => r && r.id === id);
  if (consumerDuty) {
    return {
      title: consumerDuty.title,
      type: 'Responsibility',
      action: 'Opened consumer duty',
    };
  }
  return { title: id, type: 'Legal Rights', action: 'Opened rights item' };
}

export function RightsView({
  store,
  onNotify,
  onNavigate,
  focusItemId = null,
  focusTarget = null,
  initialTab,
}) {
  const requestedTarget = focusTarget || focusItemId;
  const initialResolved = resolveRightsTarget(
    requestedTarget || initialTab,
    TARGET_COLLECTIONS
  );

  const [tab, setTab] = useState(() =>
    initialResolved
      ? initialResolved.tab
      : resolveRightsTab(initialTab || DEFAULT_TAB)
  );
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('all');
  const [highlightedId, setHighlightedId] = useState(
    initialResolved?.focusId || null
  );

  useEffect(() => {
    if (!initialResolved?.focusId) {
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
    if (!requestedTarget) return;
    const resolved = resolveRightsTarget(requestedTarget, TARGET_COLLECTIONS);
    if (!resolved) return;

    setTab(resolved.tab);
    setQuery('');
    setGroupFilter('all');
    setHighlightedId(resolved.focusId || null);

    if (!resolved.focusId) return;
    const info = getHistoryInfo(resolved.focusId);
    store.recordHistory({
      id: resolved.focusId,
      title: info.title,
      type: info.type,
      view: 'rights',
      action: info.action,
    });

    const timer = setTimeout(() => {
      const el = document.getElementById(cardDomId(resolved.focusId));
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [requestedTarget]);

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setQuery('');
    setGroupFilter('all');
    setHighlightedId(null);
  };

  const resetFilters = () => {
    setQuery('');
    setGroupFilter('all');
    setHighlightedId(null);
  };

  const rightGroupCounts = useMemo(
    () => getCitizenRightCounts(CITIZEN_RIGHTS),
    []
  );
  const dutyGroupCounts = useMemo(
    () => getCitizenResponsibilityCounts(CITIZEN_RESPONSIBILITIES),
    []
  );

  const filteredCitizenRights = useMemo(
    () =>
      tab === 'citizen-rights'
        ? filterCitizenRights(CITIZEN_RIGHTS, { query, group: groupFilter })
        : [],
    [tab, query, groupFilter]
  );

  const filteredCitizenDuties = useMemo(
    () =>
      tab === 'citizen-responsibilities'
        ? filterCitizenResponsibilities(CITIZEN_RESPONSIBILITIES, {
            query,
            group: groupFilter,
          })
        : [],
    [tab, query, groupFilter]
  );

  const isRightsGuideTab = tab === 'citizen-rights';
  const isDutiesGuideTab = tab === 'citizen-responsibilities';
  const isPlainGuideTab = isRightsGuideTab || isDutiesGuideTab;
  const hasActiveFilters = query.trim().length > 0 || groupFilter !== 'all';

  const guideConfig = isRightsGuideTab
    ? {
        groups: CITIZEN_RIGHT_GROUPS,
        counts: rightGroupCounts,
        list: filteredCitizenRights,
        total: CITIZEN_RIGHTS.length,
        itemType: 'Citizen Right',
        metaNoun: 'basic citizen rights',
        groupAriaLabel: 'Filter citizen rights by topic',
      }
    : {
        groups: CITIZEN_DUTY_GROUPS,
        counts: dutyGroupCounts,
        list: filteredCitizenDuties,
        total: CITIZEN_RESPONSIBILITIES.length,
        itemType: 'Responsibility',
        metaNoun: 'citizen responsibilities',
        groupAriaLabel: 'Filter citizen responsibilities by topic',
      };

  const consumerConfigMap = {
    'consumer-rights': {
      list: CONSUMER_RIGHTS,
      itemType: 'Consumer Right',
      pillClass: 'pill-primary',
    },
    responsibilities: {
      list: CONSUMER_RESPONSIBILITIES,
      itemType: 'Responsibility',
      pillClass: 'pill-success',
    },
  };
  const consumerActive =
    consumerConfigMap[tab] || consumerConfigMap['consumer-rights'];

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Know Your Legal Rights & Duties</h2>
          <p className="section-subtitle">
            Basic citizen rights, citizen legal responsibilities, and consumer rights & duties explained in simple language with everyday examples and official help channels.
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

      <div className="tab-row" role="tablist" aria-label="Rights and responsibilities sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'citizen-rights'}
          className={`tab-pill ${tab === 'citizen-rights' ? 'active' : ''}`}
          onClick={() => switchTab('citizen-rights')}
        >
          <Users size={16} />
          Basic Citizen Rights ({CITIZEN_RIGHTS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'citizen-responsibilities'}
          className={`tab-pill ${tab === 'citizen-responsibilities' ? 'active' : ''}`}
          onClick={() => switchTab('citizen-responsibilities')}
        >
          <Landmark size={16} />
          Citizen Responsibilities ({CITIZEN_RESPONSIBILITIES.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'consumer-rights'}
          className={`tab-pill ${tab === 'consumer-rights' ? 'active' : ''}`}
          onClick={() => switchTab('consumer-rights')}
        >
          <ShieldCheck size={16} />
          Consumer Rights ({CONSUMER_RIGHTS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'responsibilities'}
          className={`tab-pill ${tab === 'responsibilities' ? 'active' : ''}`}
          onClick={() => switchTab('responsibilities')}
        >
          <CheckSquare size={16} />
          Consumer Duties ({CONSUMER_RESPONSIBILITIES.length})
        </button>
      </div>

      {isPlainGuideTab && (
        <div className="rights-citizen-wrap">
          {isRightsGuideTab ? (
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
          ) : (
            <>
              <div className="rights-intro-card">
                <div className="rights-intro-icon" aria-hidden="true">
                  <Landmark size={26} />
                </div>
                <div>
                  <span className="pill pill-accent">
                    Plain-Language Guide · Article 51A &amp; Everyday Laws
                  </span>
                  <h3>What are citizen legal responsibilities?</h3>
                  <p>
                    Rights and duties go together. The Constitution of India lists 11 Fundamental Duties for every citizen of India in Article 51A — respect for the Constitution, National Flag and National Anthem, harmony and women&apos;s dignity, unity and cultural heritage, defending the nation, environment and wildlife, scientific temper, public property and non-violence, striving for excellence, and educating children aged 6 to 14.
                  </p>
                  <p className="rights-intro-note">
                    Ordinary laws also create binding legal duties with real penalties — like paying taxes, following road safety rules, and refusing bribes. Fundamental Duties are not standalone crimes by themselves, but many are backed by specific Acts. We also explain practical civic and digital-safety duties separately. This page is general legal awareness, not personal legal advice.
                  </p>
                </div>
              </div>

              <div
                className="callout-box rights-duty-note"
                style={{ marginBottom: 0 }}
              >
                <strong>Voting &amp; democratic participation:</strong> Every eligible voter entered on the electoral roll has the right to vote under Section 62 of the Representation of the People Act, 1951. Voting is not listed among the Fundamental Duties in Article 51A, but exercising that right thoughtfully and taking part in local ward, gram sabha, or residents&apos; meetings is an important civic responsibility.
              </div>
            </>
          )}

          <div className="rights-filter-panel card">
            <div className="rights-filter-top">
              <div className="search-bar-wrap rights-search-wrap">
                <Search size={16} className="search-icon" aria-hidden="true" />
                <input
                  type="search"
                  className="search-input"
                  aria-label={
                    isRightsGuideTab
                      ? 'Search basic citizen rights'
                      : 'Search citizen legal responsibilities'
                  }
                  placeholder={
                    isRightsGuideTab
                      ? 'Search a right or situation (e.g. arrest, speech, school, privacy)...'
                      : 'Search a duty or topic (e.g. tax, helmet, bribery, POCSO, Flag, school)...'
                  }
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
              aria-label={guideConfig.groupAriaLabel}
            >
              {guideConfig.groups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={groupFilter === group.id}
                  className={`tab-pill rights-group-chip ${groupFilter === group.id ? 'active' : ''}`}
                  onClick={() => {
                    setGroupFilter(group.id);
                    setHighlightedId(null);
                  }}
                >
                  {group.label} ({guideConfig.counts[group.id] ?? 0})
                </button>
              ))}
            </div>

            <p className="rights-filter-meta" aria-live="polite">
              Showing {guideConfig.list.length} of {guideConfig.total} {guideConfig.metaNoun}
              {groupFilter !== 'all'
                ? ` in ${guideConfig.groups.find((g) => g.id === groupFilter)?.label || ''}`
                : ''}
              {query.trim() ? ` matching "${query.trim()}"` : ''}
            </p>
          </div>

          {guideConfig.list.length === 0 ? (
            <div className="card empty-state">
              {isRightsGuideTab ? (
                <>
                  <h3>No matching citizen rights found</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Try simpler words like <strong>police</strong>, <strong>arrest</strong>, <strong>speech</strong>, <strong>religion</strong>, <strong>school</strong>, or <strong>Article 21</strong>.
                  </p>
                </>
              ) : (
                <>
                  <h3>No matching citizen responsibilities found</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Try simpler words like <strong>tax</strong>, <strong>helmet</strong>, <strong>bribery</strong>, <strong>flag</strong>, <strong>school</strong>, <strong>OTP</strong>, or <strong>child</strong>.
                  </p>
                </>
              )}
              <div className="rights-empty-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={resetFilters}
                >
                  {isRightsGuideTab
                    ? 'Show All Citizen Rights'
                    : 'Show All Citizen Responsibilities'}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-2">
              {isRightsGuideTab
                ? filteredCitizenRights.map((entry) => (
                    <article
                      key={entry.id}
                      id={cardDomId(entry.id)}
                      className={`card rights-card ${highlightedId === entry.id ? 'rights-card-highlight' : ''}`}
                    >
                      <div className="card-top">
                        <span className="pill pill-primary">{entry.badge}</span>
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
                          type: 'Citizen Right',
                          title: entry.title,
                          summary: entry.summary,
                          view: 'rights',
                        }}
                        store={store}
                        onNotify={onNotify}
                      />
                    </article>
                  ))
                : filteredCitizenDuties.map((entry) => (
                    <article
                      key={entry.id}
                      id={cardDomId(entry.id)}
                      className={`card rights-card ${highlightedId === entry.id ? 'rights-card-highlight' : ''}`}
                    >
                      <div className="card-top">
                        <span className="pill pill-primary">{entry.badge}</span>
                        {entry.kind && (
                          <span className="rights-legal-ref">{entry.kind}</span>
                        )}
                      </div>

                      <h3>{entry.title}</h3>

                      {entry.appliesTo && (
                        <p className="rights-applies-line">
                          <strong>Who must follow it:</strong> {entry.appliesTo}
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
                            How to follow it in daily life
                          </p>
                          <ul className="bullet-list">
                            {entry.keyPoints.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="callout-box duty-ignore-box">
                        <strong>What happens if ignored:</strong> {entry.consequenceIfIgnored}
                      </div>

                      <div
                        className="callout-box"
                        style={{ borderLeftColor: 'var(--success)' }}
                      >
                        <strong>Practical habit:</strong> {entry.actionTip}
                      </div>

                      <details className="rights-more-details">
                        <summary>Legal basis, overview &amp; example</summary>
                        <div className="rights-more-body">
                          <p>
                            <strong>Legal basis:</strong> {entry.legalBasis}
                          </p>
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
                          type: guideConfig.itemType,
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

          {isRightsGuideTab && onNavigate && (
            <div className="rights-help-strip">
              <div>
                <Landmark size={20} aria-hidden="true" />
                <div>
                  <strong>Rights go hand in hand with duties</strong>
                  <span>
                    Explore citizen legal responsibilities, or get help taking action on your rights.
                  </span>
                </div>
              </div>
              <div className="rights-help-strip-btns">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => switchTab('citizen-responsibilities')}
                >
                  Citizen Responsibilities
                </button>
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

          {isDutiesGuideTab && (
            <div className="rights-help-strip">
              <div>
                <Scale size={20} aria-hidden="true" />
                <div>
                  <strong>Also see the duties that protect your rights</strong>
                  <span>
                    Buying safely, keeping bills, and filing honest claims are covered under Consumer Duties.
                  </span>
                </div>
              </div>
              <div className="rights-help-strip-btns">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => switchTab('citizen-rights')}
                >
                  Basic Citizen Rights
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => switchTab('responsibilities')}
                >
                  Consumer Duties ({CONSUMER_RESPONSIBILITIES.length})
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigate('support')}
                  >
                    Support Directory <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {!isPlainGuideTab && (
        <>
          {tab === 'responsibilities' && (
            <div className="callout-box rights-duty-note">
              <strong>Consumer Duties (when you buy goods or services):</strong> These {CONSUMER_RESPONSIBILITIES.length} responsibilities apply to shopping, contracts, bills, and honest claims. Looking for constitutional and civic duties like paying taxes, road safety, and protecting public property?
              <div style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => switchTab('citizen-responsibilities')}
                >
                  <Landmark size={14} /> Open Citizen Responsibilities ({CITIZEN_RESPONSIBILITIES.length})
                </button>
              </div>
            </div>
          )}

          <div className="grid-2">
            {consumerActive.list.map((entry) => (
              <article
                key={entry.id}
                id={cardDomId(entry.id)}
                className={`card rights-card ${highlightedId === entry.id ? 'rights-card-highlight' : ''}`}
              >
                <div className="card-top">
                  <div>
                    <span
                      className={`pill ${consumerActive.pillClass}`}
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
                    type: consumerActive.itemType,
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
        </>
      )}
    </div>
  );
}
