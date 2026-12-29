import React, { useState, useMemo } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { buildSearchCorpus, searchLegalContent } from '../../utils/searchIndex';
import { ActionControls } from '../../components/common/ActionControls';

export function SearchResultsView({ query, store, onNavigate, onNotify }) {
  const [typeFilter, setTypeFilter] = useState('All');

  const corpus = useMemo(() => buildSearchCorpus(), []);
  const types = useMemo(() => {
    const s = new Set(corpus.map((c) => c.type));
    return ['All', ...Array.from(s)];
  }, [corpus]);

  const results = useMemo(
    () => searchLegalContent(corpus, query, typeFilter),
    [corpus, query, typeFilter]
  );

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">
            Search Legal Information
          </h2>
          <p className="section-subtitle">
            {query.trim()
              ? `Showing ${results.length} result${results.length === 1 ? '' : 's'} for "${query}"`
              : `Browsing all ${results.length} indexed legal topics, terms, and helplines`}
          </p>
        </div>
      </div>

      <div className="tab-row">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            className={`tab-pill ${typeFilter === t ? 'active' : ''}`}
            onClick={() => setTypeFilter(t)}
          >
            <Search size={13} />
            {t}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="card">
          <h3>No matches found</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Try another keyword such as "fraud", "refund", "MRP", "chargeback",
            "warranty", or "1915".
          </p>
        </div>
      ) : (
        <div className="grid-2">
          {results.map((item) => (
            <article key={item.id} className="card">
              <div className="card-top">
                <span className="pill pill-primary">{item.type}</span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    store.recordHistory({
                      id: item.id,
                      title: item.title,
                      type: item.type,
                      view: item.view,
                      action: 'Opened from search',
                    });
                    onNavigate(item.view, item.id);
                  }}
                >
                  View <ArrowRight size={14} />
                </button>
              </div>
              <h3>{item.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {item.summary}
              </p>
              <ActionControls
                item={item}
                store={store}
                onNotify={onNotify}
                showLearned={false}
              />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
