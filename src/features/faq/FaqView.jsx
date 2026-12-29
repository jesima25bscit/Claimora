import React, { useState, useEffect, useMemo } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';

export function FaqView({ store, onNotify }) {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Frequently Asked Questions (FAQ)</h2>
          <p className="section-subtitle">
            Simple, practical answers to common legal awareness and complaint preparation questions.
          </p>
        </div>
        <div className="search-bar-wrap" style={{ maxWidth: 320 }}>
          <Search size={16} className="search-icon" />
          <input
            type="search"
            className="search-input"
            placeholder="Search FAQs..."
            maxLength={120}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <article key={faq.id} className="card">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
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
    </div>
  );
}
