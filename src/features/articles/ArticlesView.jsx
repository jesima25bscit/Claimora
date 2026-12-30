import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Clock,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
} from 'lucide-react';
import { EDUCATIONAL_ARTICLES } from '../../data/legalData';
import { ActionControls } from '../../components/common/ActionControls';
import {
  getArticleCategories,
  getArticleCategoryCounts,
  filterArticles,
  findArticleById,
  buildArticleText,
} from './articlesLogic';

export function ArticlesView({ store, onNotify, initialArticleId = null }) {
  const focusedArticle = findArticleById(EDUCATIONAL_ARTICLES, initialArticleId);
  const [openId, setOpenId] = useState(
    focusedArticle ? focusedArticle.id : EDUCATIONAL_ARTICLES[0].id
  );
  const [category, setCategory] = useState(
    focusedArticle ? focusedArticle.category : 'All'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    store.recordHistory({
      id: 'view-articles',
      title: 'Legal Learning Articles',
      type: 'Legal Article',
      view: 'articles',
      action: 'Viewed Articles',
    });
  }, []);

  useEffect(() => {
    if (!focusedArticle) return undefined;
    const timer = setTimeout(() => {
      const el = document.getElementById(`article-card-${focusedArticle.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => clearTimeout(timer);
  }, [focusedArticle]);

  const categories = useMemo(
    () => getArticleCategories(EDUCATIONAL_ARTICLES),
    []
  );
  const counts = useMemo(
    () => getArticleCategoryCounts(EDUCATIONAL_ARTICLES),
    []
  );
  const filtered = useMemo(
    () => filterArticles(EDUCATIONAL_ARTICLES, { category, query }),
    [category, query]
  );

  const clearFilters = () => {
    setCategory('All');
    setQuery('');
  };

  const copyArticle = async (article) => {
    try {
      await navigator.clipboard.writeText(buildArticleText(article));
      onNotify?.(`Copied "${article.title}"`);
    } catch {
      onNotify?.('Could not copy article text');
    }
  };

  const saveArticle = (article) => {
    try {
      const blob = new Blob([buildArticleText(article)], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${article.id}.txt`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      onNotify?.(`Saved "${article.title}" as .txt`);
    } catch {
      onNotify?.('Could not save article text');
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Learn the Basics: Legal Awareness Articles</h2>
          <p className="section-subtitle">
            Short, plain-language guides to everyday laws, consumer rights, and safe complaint preparation.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="pill pill-accent">
            {filtered.length} of {EDUCATIONAL_ARTICLES.length} articles
          </span>
          <div className="search-bar-wrap" style={{ maxWidth: 260 }}>
            <Search size={16} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search articles..."
              aria-label="Search articles"
              maxLength={120}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Clear article search"
                onClick={() => setQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="callout-box rights-intro-card" style={{ marginBottom: 16 }}>
        <strong>Educational information only, not legal advice.</strong> Laws and
        deadlines vary by place and change over time, so verify important details
        with official government sources or a qualified professional.
      </div>

      <div className="tab-row">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`tab-pill ${category === c ? 'active' : ''}`}
            onClick={() => setCategory(c)}
          >
            <BookOpen size={13} />
            {c} ({counts[c] || 0})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <h3>No matching articles</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Try another keyword such as "receipt", "refund", "OTP", "warranty", or
            "ombudsman", or clear your filters.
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
          {filtered.map((article) => {
            const isOpen = openId === article.id;
            const isFocused = focusedArticle?.id === article.id;
            return (
              <article
                key={article.id}
                id={`article-card-${article.id}`}
                className={`card ${isFocused ? 'rights-card-highlight' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : article.id)}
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
                    <BookOpen size={18} color="var(--primary-text)" style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 700, fontSize: '1rem' }}>
                      {article.title}
                    </span>
                  </span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                    marginTop: 8,
                  }}
                >
                  <span className="pill pill-primary">{article.category}</span>
                  <span className="pill pill-accent">
                    <Clock size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />
                    {article.readingMinutes} min read
                  </span>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', marginTop: 10 }}>
                  {article.summary}
                </p>

                {isOpen && (
                  <>
                    <div className="rights-simple-box" style={{ marginTop: 12 }}>
                      <strong>In Simple Words</strong>
                      <p>{article.inSimpleWords}</p>
                    </div>

                    <div style={{ marginTop: 14 }}>
                      {article.sections.map((section) => (
                        <div key={section.heading} style={{ marginBottom: 12 }}>
                          <h4 style={{ margin: '0 0 4px', fontSize: '0.96rem' }}>
                            {section.heading}
                          </h4>
                          <p
                            style={{
                              margin: 0,
                              color: 'var(--text-secondary)',
                              fontSize: '0.93rem',
                            }}
                          >
                            {section.body}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="callout-box" style={{ marginTop: 12 }}>
                      <strong>Key Takeaways</strong>
                      <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>
                        {article.keyTakeaways.map((point) => (
                          <li key={point} style={{ fontSize: '0.93rem' }}>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => copyArticle(article)}
                      >
                        <Copy size={14} /> Copy Text
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => saveArticle(article)}
                      >
                        <Download size={14} /> Save .txt
                      </button>
                    </div>

                    <ActionControls
                      item={{
                        id: article.id,
                        type: 'Legal Article',
                        title: article.title,
                        summary: article.summary,
                        view: 'articles',
                      }}
                      store={store}
                      onNotify={onNotify}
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
