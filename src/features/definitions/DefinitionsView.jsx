import React, { useState, useEffect, useMemo } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { LEGAL_DEFINITIONS } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';

export function DefinitionsView({ store, onNotify }) {
  const [filterCategory, setFilterCategory] = useState('All');
  const [localQuery, setLocalQuery] = useState('');

  useEffect(() => {
    store.recordHistory({
      id: 'view-definitions',
      title: 'Legal Definitions Glossary',
      type: 'Legal Definition',
      view: 'definitions',
      action: 'Explored glossary',
    });
  }, []);

  const categories = useMemo(() => {
    const set = new Set(LEGAL_DEFINITIONS.map((d) => d.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    return LEGAL_DEFINITIONS.filter((d) => {
      const catOk = filterCategory === 'All' || d.category === filterCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        d.term.toLowerCase().includes(q) ||
        d.plainMeaning.toLowerCase().includes(q) ||
        d.example.toLowerCase().includes(q)
      );
    });
  }, [filterCategory, localQuery]);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Legal Definitions Glossary</h2>
          <p className="section-subtitle">
            Important consumer law terms explained in clear, everyday language.
          </p>
        </div>
        <div className="search-bar-wrap" style={{ maxWidth: 320 }}>
          <Search size={16} className="search-icon" />
          <input
            type="search"
            className="search-input"
            placeholder="Filter terms (e.g., Chargeback, MRP)..."
            maxLength={120}
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="tab-row">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tab-pill ${filterCategory === cat ? 'active' : ''}`}
            onClick={() => setFilterCategory(cat)}
          >
            <BookOpen size={14} />
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <h3>No matching terms</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Try clearing your filter or searching a broader word like "refund",
            "warranty", or "ombudsman".
          </p>
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((item) => (
            <article key={item.id} className="card">
              <div className="card-top">
                <div>
                  <span className="pill pill-primary" style={{ marginBottom: 8 }}>
                    {item.category}
                  </span>
                  <h3>{item.term}</h3>
                </div>
              </div>

              <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                {item.plainMeaning}
              </p>

              <div className="callout-box">
                <strong>Example:</strong> {item.example}
              </div>

              <div className="callout-box" style={{ borderLeftColor: 'var(--accent)' }}>
                <strong>Why It Matters:</strong> {item.whyItMatters}
              </div>

              <ActionControls
                item={{
                  id: item.id,
                  type: 'Legal Definition',
                  title: item.term,
                  summary: item.plainMeaning,
                  view: 'definitions',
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
