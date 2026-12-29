import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  PackageX,
  Receipt,
  Megaphone,
  ShoppingBag,
  Laptop,
  Briefcase,
  Building2,
  AlertCircle,
  CheckCircle,
  FileText,
  Gavel,
  ArrowRight,
  Clock,
  Search,
  ExternalLink,
} from 'lucide-react';
import { COMPLAINT_CATEGORIES } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';
import {
  CATEGORY_GROUPS,
  getFeaturedCategories,
  findComplaintCategory,
  getCategoryGroupLabel,
  getCategoryGroupCounts,
  filterComplaintCategories,
} from './categoryLogic';

const CATEGORY_ICONS = {
  'cat-fraud': ShieldAlert,
  'cat-defective': PackageX,
  'cat-overcharging': Receipt,
  'cat-misleading': Megaphone,
  'cat-consumer': ShoppingBag,
  'cat-cybercrime': Laptop,
  'cat-workplace': Briefcase,
  'cat-public': Building2,
};

const CATEGORY_QUADRANTS = [
  {
    key: 'warningSigns',
    title: 'Common Warning Signs',
    Icon: AlertCircle,
    iconColor: 'var(--danger)',
  },
  {
    key: 'immediateActions',
    title: 'Immediate Actions to Take',
    Icon: CheckCircle,
    iconColor: 'var(--success)',
  },
  {
    key: 'evidenceNeeded',
    title: 'Required Evidence',
    Icon: FileText,
    iconColor: 'var(--primary-text)',
  },
  {
    key: 'typicalRemedies',
    title: 'Typical Remedies & Outcomes',
    Icon: Gavel,
    iconColor: 'var(--accent)',
  },
];

function resolveInitialCategoryId(initialCategoryId) {
  const match = findComplaintCategory(COMPLAINT_CATEGORIES, initialCategoryId);
  return match ? match.id : 'cat-consumer';
}

function scrollToDetailCard(delay = 120) {
  window.setTimeout(() => {
    document
      .getElementById('category-detail-card')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, delay);
}

export function CategoriesView({ store, onNotify, onNavigate, initialCategoryId }) {
  const [selectedId, setSelectedId] = useState(() =>
    resolveInitialCategoryId(initialCategoryId)
  );
  const [activeGroup, setActiveGroup] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const target = findComplaintCategory(COMPLAINT_CATEGORIES, initialCategoryId);
    if (target) {
      setSelectedId(target.id);
      setActiveGroup('all');
      setSearchTerm('');
      scrollToDetailCard(320);
    }
  }, [initialCategoryId]);

  const activeCategory =
    findComplaintCategory(COMPLAINT_CATEGORIES, selectedId) ||
    COMPLAINT_CATEGORIES[0];

  useEffect(() => {
    store.recordHistory({
      id: activeCategory.id,
      title: activeCategory.name,
      type: 'Complaint Category',
      view: 'categories',
      action: 'Reviewed category guide',
    });
  }, [activeCategory.id]);

  const featuredCategories = getFeaturedCategories(COMPLAINT_CATEGORIES);
  const groupCounts = getCategoryGroupCounts(COMPLAINT_CATEGORIES);
  const filteredCategories = filterComplaintCategories(COMPLAINT_CATEGORIES, {
    group: activeGroup,
    query: searchTerm,
  });
  const isFiltered = activeGroup !== 'all' || searchTerm.trim().length > 0;

  const selectCategory = (id, shouldScroll = false) => {
    if (!findComplaintCategory(COMPLAINT_CATEGORIES, id)) return;
    setSelectedId(id);
    if (shouldScroll) scrollToDetailCard(80);
  };

  const handleGroupChange = (groupId) => {
    setActiveGroup(groupId);
    const next = filterComplaintCategories(COMPLAINT_CATEGORIES, {
      group: groupId,
      query: searchTerm,
    });
    if (next.length > 0 && !next.some((c) => c.id === selectedId)) {
      setSelectedId(next[0].id);
    }
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    const next = filterComplaintCategories(COMPLAINT_CATEGORIES, {
      group: activeGroup,
      query: value,
    });
    if (next.length > 0 && !next.some((c) => c.id === selectedId)) {
      setSelectedId(next[0].id);
    }
  };

  const resetFilters = () => {
    setActiveGroup('all');
    setSearchTerm('');
  };

  const handleFeaturedKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectCategory(id, true);
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Complaint Categories</h2>
          <p className="section-subtitle">
            Find your issue across Consumer, Cybercrime, Public Services, and Workplace disputes — with warning signs, evidence, deadlines, and official filing channels.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onNavigate('guidance', 'guide')}
        >
          How to Prepare a Complaint <ArrowRight size={15} />
        </button>
      </div>

      <section style={{ marginBottom: 22 }} aria-labelledby="featured-categories-heading">
        <div className="section-header" style={{ marginBottom: 12 }}>
          <div>
            <h3 id="featured-categories-heading" className="section-title" style={{ fontSize: '1.2rem' }}>
              Main Complaint Categories
            </h3>
            <p className="section-subtitle">
              Choose a core area below or filter all 8 category playbooks by group or keyword.
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))',
            gap: 14,
          }}
        >
          {featuredCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || AlertCircle;
            const isSelected = selectedId === cat.id;
            return (
              <div
                key={cat.id}
                className={`card card-interactive ${isSelected ? 'rights-card-highlight' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', marginBottom: 0 }}
                onClick={() => selectCategory(cat.id, true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => handleFeaturedKeyDown(e, cat.id)}
                aria-label={`Open ${cat.name} playbook`}
              >
                <div className="card-top">
                  <div className={`icon-box icon-${cat.color}`}>
                    <Icon size={20} />
                  </div>
                  <span className={`pill pill-${cat.color}`}>
                    {getCategoryGroupLabel(cat.group)}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.06rem', marginBottom: 8 }}>{cat.name}</h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.55,
                    marginBottom: 10,
                  }}
                >
                  {cat.inSimpleWords}
                </p>
                <div
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    padding: '9px 12px',
                    marginBottom: 12,
                  }}
                >
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--text-muted)' }}>
                    Common examples
                  </div>
                  <ul className="bullet-list" style={{ fontSize: '0.83rem', margin: 0 }}>
                    {cat.examples.slice(0, 2).map((ex, idx) => (
                      <li key={idx}>{ex}</li>
                    ))}
                  </ul>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginTop: 'auto',
                    paddingTop: 4,
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectCategory(cat.id, true);
                    }}
                    onKeyDown={(e) => e.stopPropagation()}
                  >
                    View Playbook
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('guidance', cat.recommendedRouteId);
                    }}
                    onKeyDown={(e) => e.stopPropagation()}
                  >
                    Prepare Guide
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="card" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
          <label htmlFor="category-search-input" className="field-label" style={{ marginBottom: 0 }}>
            Filter categories by group or keyword
          </label>
          {isFiltered && (
            <button type="button" className="btn btn-outline btn-sm" onClick={resetFilters}>
              Reset filters
            </button>
          )}
        </div>

        <div style={{ position: 'relative', marginBottom: 14 }}>
          <Search
            size={16}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            id="category-search-input"
            type="search"
            className="field-input"
            aria-label="Search complaint categories"
            placeholder="Try UPI fraud, ration card, unpaid salary, MRP, refund..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            style={{ paddingLeft: 36 }}
          />
        </div>

        <div className="tab-row" style={{ marginBottom: 12 }} role="group" aria-label="Category groups">
          <button
            type="button"
            className={`tab-pill ${activeGroup === 'all' ? 'active' : ''}`}
            aria-pressed={activeGroup === 'all'}
            onClick={() => handleGroupChange('all')}
          >
            All ({groupCounts.all})
          </button>
          {CATEGORY_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              className={`tab-pill ${activeGroup === group.id ? 'active' : ''}`}
              aria-pressed={activeGroup === group.id}
              title={group.description}
              onClick={() => handleGroupChange(group.id)}
            >
              {group.label} ({groupCounts[group.id] || 0})
            </button>
          ))}
        </div>

        <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginBottom: 10 }}>
          Showing {filteredCategories.length} of {COMPLAINT_CATEGORIES.length} categories
          {isFiltered ? ' (filtered)' : ''} — click any category to view its playbook below.
        </p>

        {filteredCategories.length > 0 ? (
          <div className="tab-row" style={{ marginBottom: 0 }}>
            {filteredCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || AlertCircle;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`tab-pill ${selectedId === cat.id ? 'active' : ''}`}
                  aria-pressed={selectedId === cat.id}
                  onClick={() => selectCategory(cat.id)}
                >
                  <Icon size={16} />
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="callout-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem' }}>
              <AlertCircle size={18} color="var(--warning, #d97706)" />
              <span>
                No category matches &ldquo;{searchTerm.trim()}&rdquo; in the selected group. Try a broader keyword or reset filters.
              </span>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
              Show all categories
            </button>
          </div>
        )}
      </div>

      <div
        id="category-detail-card"
        className={`card ${selectedId ? 'rights-card-highlight' : ''}`}
        style={{ marginBottom: 18, scrollMarginTop: 90 }}
      >
        <div className="card-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div className={`icon-box icon-${activeCategory.color}`}>
              {React.createElement(CATEGORY_ICONS[activeCategory.id] || AlertCircle, {
                size: 22,
              })}
            </div>
            <div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                <span className={`pill pill-${activeCategory.color}`}>{activeCategory.severity}</span>
                <span className="pill">{getCategoryGroupLabel(activeCategory.group)}</span>
              </div>
              <h2>{activeCategory.name}</h2>
            </div>
          </div>
        </div>

        <div className="callout-box rights-simple-box" style={{ marginBottom: 14 }}>
          <div className="rights-simple-label">In Simple Words</div>
          <p style={{ margin: 0 }}>{activeCategory.inSimpleWords}</p>
        </div>

        <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
          {activeCategory.summary}
        </p>

        <div style={{ marginBottom: 16 }}>
          <h4 style={{ marginBottom: 8, fontSize: '0.92rem' }}>Typical Situations Covered</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {activeCategory.examples.map((example, idx) => (
              <span
                key={idx}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 999,
                  padding: '5px 12px',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {example}
              </span>
            ))}
          </div>
        </div>

        <div className="grid-2">
          {CATEGORY_QUADRANTS.map(({ key, title, Icon, iconColor }) => (
            <div
              key={key}
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: 16,
              }}
            >
              <h4 style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                <Icon size={17} color={iconColor} />
                {title}
              </h4>
              <ul className="bullet-list">
                {(activeCategory[key] || []).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: 16,
            marginTop: 16,
          }}
        >
          <h4 style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
            <Clock size={17} color="var(--primary-text)" />
            Time Limits &amp; Deadlines
          </h4>
          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {activeCategory.timeLimit}
          </p>
        </div>

        <div style={{ marginTop: 18 }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
            <Gavel size={17} color="var(--accent)" />
            Where to File &amp; Official Channels
          </h4>
          <div className="grid-3">
            {activeCategory.whereToFile.map((w, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: 14,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  {w.website ? (
                    <a
                      href={w.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      {w.name}
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <strong style={{ fontSize: '0.92rem' }}>{w.name}</strong>
                  )}
                </div>
                {w.helpline && (
                  <div style={{ marginBottom: 8 }}>
                    <span className={`pill pill-${activeCategory.color}`}>Helpline: {w.helpline}</span>
                  </div>
                )}
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                  {w.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onNavigate('guidance', activeCategory.recommendedRouteId)}
          >
            Open Recommended Filing Route <ArrowRight size={14} />
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onNavigate('guidance', 'prep')}
          >
            <FileText size={14} />
            Prepare Complaint &amp; Checklist
          </button>
        </div>

        <ActionControls
          item={{
            id: activeCategory.id,
            type: 'Complaint Category',
            title: activeCategory.name,
            summary: activeCategory.summary,
            view: 'categories',
          }}
          store={store}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}
