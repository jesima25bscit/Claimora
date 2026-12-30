import React, { useState, useEffect, useMemo } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';
import { getFaqTopics, getFaqTopicCounts, filterFaqs } from './faqLogic';

export function FaqView({ store, onNotify }) {
  const [openIds, setOpenIds] = useState([FAQ_ITEMS[0].id]);
  const [topic, setTopic] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    store.recordHistory({
      id: 'view-faq',
      title: 'Legal Awareness FAQs',
      type: 'FAQ',
      view: 'faq',
      action: 'Viewed FAQs',
    });
  }, []);

  const topics = useMemo(() => getFaqTopics(FAQ_ITEMS), []);
  const counts = useMemo(() => getFaqTopicCounts(FAQ_ITEMS), []);
  const filtered = useMemo(
    () => filterFaqs(FAQ_ITEMS, { topic, query }),
    [topic, query]
  );
  const allOpen =
    filtered.length > 0 && filtered.every((f) => openIds.includes(f.id));

  const toggleFaq = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setTopic('All');
    setQuery('');
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Frequently Asked Questions (FAQ)</h2>
          <p className="section-subtitle">
            Simple, practical answers to common legal awareness and complaint preparation questions.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="pill pill-accent">
            {filtered.length} of {FAQ_ITEMS.length} questions
          </span>
          {filtered.length > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() =>
                setOpenIds(allOpen ? [] : filtered.map((f) => f.id))
              }
            >
              {allOpen ? 'Collapse All' : 'Expand All'}
            </button>
          )}
          <div className="search-bar-wrap" style={{ maxWidth: 260 }}>
            <Search size={16} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search FAQs..."
              aria-label="Search FAQs"
              maxLength={120}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Clear FAQ search"
                onClick={() => setQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="tab-row">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            className={`tab-pill ${topic === t ? 'active' : ''}`}
            onClick={() => setTopic(t)}
          >
            <HelpCircle size={13} />
            {t} ({counts[t] || 0})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <h3>No matching questions</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Try another keyword such as "MRP", "refund", "ombudsman", or "legal
            notice", or clear your filters.
          </p>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <article key={faq.id} className="card">
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    width: '100%',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: 'var(--text-primary)',
                  }}
                  aria-expanded={isOpen}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <HelpCircle size={18} color="var(--primary-text)" style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 700, fontSize: '1rem' }}>
                      {faq.question}
                    </span>
                  </span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {isOpen && (
                  <>
                    <div style={{ margin: '8px 0 10px' }}>
                      <span className="pill pill-primary">{faq.topic}</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                      {faq.answer}
                    </p>
                    <ActionControls
                      item={{
                        id: faq.id,
                        type: 'FAQ',
                        title: faq.question,
                        summary: faq.answer,
                        view: 'faq',
                      }}
                      store={store}
                      onNotify={onNotify}
                      showLearned={false}
                    />
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
