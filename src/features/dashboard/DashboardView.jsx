import React from 'react';
import {
  Home,
  ShieldCheck,
  MessageSquareWarning,
  Compass,
  UserCircle2,
  ArrowRight,
  Bookmark,
  History,
  FileCheck2,
  Sparkles,
  ClipboardEdit,
  ShoppingBag,
  ShieldAlert,
  Building2,
  Briefcase,
} from 'lucide-react';
import {
  APP_INFO,
  CONSUMER_RIGHTS,
  CITIZEN_RIGHTS,
  CONSUMER_RESPONSIBILITIES,
  CITIZEN_RESPONSIBILITIES,
  LEGAL_DEFINITIONS,
  CONSUMER_LAWS,
  COMPLAINT_CATEGORIES,
} from '../../data/legalData';
import { ClaimoraLogo } from '../../components/common/ClaimoraLogo';

const FALLBACK_SIMPLE_NAV = [
  { id: 'dashboard', label: 'Home', icon: Home, description: 'Return to the welcome overview and your progress.' },
  { id: 'rights', label: 'Legal Rights', icon: ShieldCheck, description: 'Understand your consumer and citizen rights and duties.' },
  { id: 'categories', label: 'Complaints', icon: MessageSquareWarning, description: 'Find your complaint type, warning signs, and remedies.' },
  { id: 'guidance', label: 'Guidance', icon: Compass, description: 'Follow step-by-step guidance and prepare your complaint.' },
  { id: 'account', label: 'Profile', icon: UserCircle2, description: 'View your profile, sign in, or manage your local account.' },
];

const MORE_SECTIONS = [
  { id: 'rights', targetId: 'citizen-responsibilities', label: 'Citizen Responsibilities' },
  { id: 'laws', label: 'Legal Awareness' },
  { id: 'articles', label: 'Legal Articles' },
  { id: 'documents', label: 'Legal Documents' },
  { id: 'definitions', label: 'Legal Terms' },
  { id: 'decisions', label: 'Informed Decisions' },
  { id: 'saved', label: 'Saved & History' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'faq', label: 'FAQs' },
  { id: 'support', label: 'Help & Support' },
];

const HOME_FEATURED_CATEGORIES = [
  { id: 'cat-consumer', Icon: ShoppingBag, tag: 'Consumer' },
  { id: 'cat-cybercrime', Icon: ShieldAlert, tag: 'Cybercrime' },
  { id: 'cat-public', Icon: Building2, tag: 'Public Services' },
  { id: 'cat-workplace', Icon: Briefcase, tag: 'Workplace' },
];

export function DashboardView({
  store,
  onNavigate,
  onOpenBeginnerWizard,
  simpleNavItems = [],
  activeView = 'dashboard',
}) {
  const navItems = simpleNavItems.length ? simpleNavItems : FALLBACK_SIMPLE_NAV;
  const totalLearnable =
    CONSUMER_RIGHTS.length +
    CITIZEN_RIGHTS.length +
    CONSUMER_RESPONSIBILITIES.length +
    CITIZEN_RESPONSIBILITIES.length +
    LEGAL_DEFINITIONS.length +
    CONSUMER_LAWS.length;
  const learnedCount = store.learnedIds.length;
  const progressPct = Math.min(
    100,
    Math.round((learnedCount / Math.max(1, totalLearnable)) * 100)
  );
  const firstName =
    store.session && !store.session.isGuest
      ? store.session.name.split(' ')[0]
      : null;

  return (
    <div>
      {/* Welcome Hero with Claimora Logo */}
      <section className="hero-banner home-hero">
        <div>
          <div className="home-logo-wrap">
            <ClaimoraLogo
              size={72}
              withWordmark
              tone="light"
              tagline={APP_INFO.tagline}
            />
          </div>
          <span className="hero-eyebrow">
            <Sparkles size={13} />
            {firstName ? 'Welcome back to Claimora' : 'Welcome to Claimora'}
          </span>
          <h1>
            {firstName
              ? `Welcome back, ${firstName}!`
              : 'Welcome! Know Your Rights with Confidence.'}
          </h1>
          <p>
            Welcome to your legal awareness companion. Explore your legal rights,
            understand your complaint options, and prepare clear, well-organized
            complaints step by step.
          </p>
          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-amber"
              onClick={() => onNavigate('guidance', 'prep')}
            >
              <ClipboardEdit size={17} />
              Prepare a Complaint
            </button>
            <button
              type="button"
              className="btn btn-ghost-light"
              onClick={onOpenBeginnerWizard}
            >
              <Compass size={17} />
              Where Do I Begin?
            </button>
            <button
              type="button"
              className="btn btn-ghost-light"
              onClick={() => onNavigate('rights')}
            >
              <ShieldCheck size={17} />
              My Legal Rights
            </button>
          </div>
        </div>

        <div className="hero-stats-panel">
          <div className="hero-stat">
            <div className="hero-stat-num">
              {learnedCount}
              <span style={{ fontSize: '0.9rem', fontWeight: 600, opacity: 0.8 }}>
                /{totalLearnable}
              </span>
            </div>
            <div className="hero-stat-label">
              Topics learned ({progressPct}%)
            </div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{store.savedDrafts.length}</div>
            <div className="hero-stat-label">Saved drafts</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{store.savedItems.length}</div>
            <div className="hero-stat-label">Bookmarks</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">
              {store.completedSteps.length}
              <span style={{ fontSize: '0.9rem', fontWeight: 600, opacity: 0.8 }}>
                /6
              </span>
            </div>
            <div className="hero-stat-label">Guidance steps done</div>
          </div>
        </div>
      </section>

      {/* Simple Five-Item Navigation Menu */}
      <section className="home-simple-nav" aria-labelledby="home-nav-heading">
        <div className="section-header">
          <div>
            <h2 id="home-nav-heading" className="section-title">
              Navigation Menu
            </h2>
            <p className="section-subtitle">
              Jump straight to Home, Legal Rights, Complaints, Guidance, or Profile.
            </p>
          </div>
        </div>

        <nav className="simple-nav-bar" aria-label="Simple section navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={`bar-${item.id}`}
                type="button"
                className={`simple-nav-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="simple-nav-grid">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={`card-${item.id}`}
                type="button"
                className="simple-nav-card"
                onClick={() => onNavigate(item.id)}
              >
                <div className="simple-nav-card-top">
                  <span
                    className={`icon-box ${
                      index % 2 === 0 ? 'icon-primary' : 'icon-accent'
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <ArrowRight size={16} className="simple-nav-arrow" />
                </div>
                <span className="simple-nav-card-title">{item.label}</span>
                <p className="simple-nav-card-desc">{item.description}</p>
              </button>
            );
          })}
        </div>

        <div className="more-links-row">
          <span className="more-links-label">More sections:</span>
          {MORE_SECTIONS.map((section) => (
            <button
              key={section.targetId ? `${section.id}-${section.targetId}` : section.id}
              type="button"
              className="more-link-chip"
              onClick={() => onNavigate(section.id, section.targetId || null)}
            >
              {section.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Complaint Categories */}
      <section style={{ marginBottom: 26 }} aria-labelledby="home-categories-heading">
        <div className="section-header">
          <div>
            <h2 id="home-categories-heading" className="section-title">
              Complaint Categories
            </h2>
            <p className="section-subtitle">
              Consumer, Cybercrime, Public Services, and Workplace — pick a category to see warning signs, evidence, deadlines, and where to file.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onNavigate('categories')}
          >
            View all categories <ArrowRight size={14} />
          </button>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
          }}
        >
          {HOME_FEATURED_CATEGORIES.map(({ id, Icon, tag }) => {
            const cat = COMPLAINT_CATEGORIES.find((c) => c.id === id);
            if (!cat) return null;
            return (
              <div
                key={id}
                className="card card-interactive"
                style={{ marginBottom: 0, display: 'flex', flexDirection: 'column' }}
                onClick={() => onNavigate('categories', id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('categories', id);
                  }
                }}
                aria-label={`Explore ${cat.name} category`}
              >
                <div className="card-top">
                  <div className={`icon-box icon-${cat.color}`}>
                    <Icon size={20} />
                  </div>
                  <span className={`pill pill-${cat.color}`}>{tag}</span>
                </div>
                <h3 style={{ fontSize: '1.04rem', marginBottom: 6 }}>{cat.name}</h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.55,
                    marginBottom: 10,
                  }}
                >
                  {cat.summary}
                </p>
                <span
                  style={{
                    marginTop: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.83rem',
                    fontWeight: 700,
                    color: 'var(--primary-text)',
                  }}
                >
                  Open category playbook <ArrowRight size={14} />
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Priority Consumer Reminders */}
      <section style={{ marginBottom: 24 }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Priority Legal Reminders</h2>
            <p className="section-subtitle">
              Quick rules that protect your claim before deadlines expire
            </p>
          </div>
        </div>
        <div className="grid-3">
          <div
            className="card card-interactive"
            onClick={() => onNavigate('categories', 'cat-cybercrime')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ')
                onNavigate('categories', 'cat-cybercrime');
            }}
          >
            <div className="card-top">
              <span className="pill pill-danger">Urgent Fraud Rule</span>
              <ArrowRight size={15} color="var(--text-muted)" />
            </div>
            <h3>Report Financial Cyber Fraud Immediately</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              For unauthorized UPI or card debits, call your bank and cybercrime
              helpline (1930) right away - fast reporting improves fund-freeze chances.
            </p>
          </div>
          <div
            className="card card-interactive"
            onClick={() => onNavigate('guidance', 'prep')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ')
                onNavigate('guidance', 'prep');
            }}
          >
            <div className="card-top">
              <span className="pill pill-accent">Evidence First</span>
              <ArrowRight size={15} color="var(--text-muted)" />
            </div>
            <h3>Screenshot Before Escalating</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Ads, checkout totals, and product pages change quickly. Capture
              screenshots with dates and save itemized bills before complaining.
            </p>
          </div>
          <div
            className="card card-interactive"
            onClick={() => onNavigate('documents')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onNavigate('documents');
            }}
          >
            <div className="card-top">
              <span className="pill pill-success">Written Notice</span>
              <ArrowRight size={15} color="var(--text-muted)" />
            </div>
            <h3>Use Sample Legal Letters</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Always send complaints in writing using clear factual dates - pick a
              ready-made letter template from Legal Documents.
            </p>
          </div>
        </div>
      </section>

      {/* Learning Progress & Recent Activity Snapshot */}
      <section className="grid-2">
        <div className="card">
          <div className="card-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="icon-box icon-success">
                <FileCheck2 size={20} />
              </div>
              <div>
                <h3>Your Learning Progress</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Track legal awareness modules you have mastered
                </p>
              </div>
            </div>
            <span className="pill pill-success">{progressPct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            You have marked <strong>{learnedCount}</strong> of{' '}
            <strong>{totalLearnable}</strong> core rights, duties, terms, and laws as learned.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onNavigate('saved')}
            >
              <Bookmark size={14} /> Saved ({store.savedItems.length})
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onNavigate('saved')}
            >
              <History size={14} /> History ({store.history.length})
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="icon-box icon-accent">
                <History size={20} />
              </div>
              <div>
                <h3>Recent Learning &amp; Draft Activity</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Quick resume from your latest actions
                </p>
              </div>
            </div>
          </div>

          {store.history.length === 0 ? (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              No activity recorded yet. Explore Rights, Legal Documents, or
              save a Complaint Draft to start building your history log.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {store.history.slice(0, 4).map((entry, idx) => (
                <div
                  key={`${entry.id}-${entry.timestamp}-${idx}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                  }}
                  onClick={() => onNavigate(entry.view || 'dashboard', entry.id)}
                >
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                      {entry.title}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {entry.action}  {entry.type}
                    </div>
                  </div>
                  <ArrowRight size={14} color="var(--text-muted)" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
