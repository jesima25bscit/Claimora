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
} from 'lucide-react';
import { COMPLAINT_CATEGORIES } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';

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

export function CategoriesView({ store, onNotify, onNavigate, initialCategoryId }) {
  const [selectedId, setSelectedId] = useState(
    initialCategoryId || COMPLAINT_CATEGORIES[0].id
  );

  useEffect(() => {
    if (initialCategoryId) {
      setSelectedId(initialCategoryId);
    }
  }, [initialCategoryId]);

  const activeCategory =
    COMPLAINT_CATEGORIES.find((c) => c.id === selectedId) || COMPLAINT_CATEGORIES[0];

  useEffect(() => {
    store.recordHistory({
      id: activeCategory.id,
      title: activeCategory.name,
      type: 'Complaint Category',
      view: 'categories',
      action: 'Reviewed category guide',
    });
  }, [activeCategory.id]);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Complaint Categories</h2>
          <p className="section-subtitle">
            Playbooks for Consumer Complaints, Cybercrime, Workplace Issues, Public Services, Fraud, Defective Products, Overcharging, and Misleading Ads.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onNavigate('guidance')}
        >
          Prepare a Complaint <ArrowRight size={15} />
        </button>
      </div>

      {/* Category selector tabs */}
      <div className="tab-row">
        {COMPLAINT_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id] || AlertCircle;
          return (
            <button
              key={cat.id}
              type="button"
              className={`tab-pill ${selectedId === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedId(cat.id)}
            >
              <Icon size={16} />
              {cat.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Active Category Deep-Dive */}
      <div className="card" style={{ marginBottom: 18 }}>
        <div className="card-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className={`icon-box icon-${activeCategory.color}`}>
              {React.createElement(CATEGORY_ICONS[activeCategory.id] || AlertCircle, {
                size: 22,
              })}
            </div>
            <div>
              <span className={`pill pill-${activeCategory.color}`} style={{ marginBottom: 6 }}>
                {activeCategory.severity}
              </span>
              <h2>{activeCategory.name}</h2>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
          {activeCategory.summary}
        </p>

        <div className="grid-2">
          <div
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 16,
            }}
          >
            <h4 style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
              <AlertCircle size={17} color="var(--danger)" />
              Common Warning Signs
            </h4>
            <ul className="bullet-list">
              {activeCategory.warningSigns.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 16,
            }}
          >
            <h4 style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
              <CheckCircle size={17} color="var(--success)" />
              Immediate Actions to Take
            </h4>
            <ul className="bullet-list">
              {activeCategory.immediateActions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 16,
            }}
          >
            <h4 style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
              <FileText size={17} color="var(--primary-text)" />
              Required Evidence
            </h4>
            <ul className="bullet-list">
              {activeCategory.evidenceNeeded.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 16,
            }}
          >
            <h4 style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
              <Gavel size={17} color="var(--accent)" />
              Typical Remedies &amp; Outcomes
            </h4>
            <ul className="bullet-list">
              {activeCategory.typicalRemedies.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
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
