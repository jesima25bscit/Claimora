import React from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  Compass,
  Scale,
  PhoneCall,
  Lightbulb,
  ArrowRight,
  Bookmark,
  History,
  FileCheck2,
  Sparkles,
  FileText,
  HelpCircle,
  Bell,
  ClipboardEdit,
} from 'lucide-react';
import {
  CONSUMER_RIGHTS,
  CITIZEN_RIGHTS,
  CONSUMER_RESPONSIBILITIES,
  CITIZEN_RESPONSIBILITIES,
  COMPLAINT_CATEGORIES,
  LEGAL_DEFINITIONS,
  CONSUMER_LAWS,
  LEGAL_DOCUMENT_TEMPLATES,
  FAQ_ITEMS,
} from '../../data/legalData';

export function DashboardView({ store, onNavigate, onOpenBeginnerWizard }) {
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
  const unreadNotifs = store.notifications.filter((n) => !n.read).length;

  const homeCorePillars = [
    {
      id: 'laws',
      title: 'Legal Awareness',
      desc: 'Understand consumer & citizen protection laws in plain language.',
      icon: Scale,
      tone: 'icon-primary',
      meta: `${CONSUMER_LAWS.length} law guides`,
    },
    {
      id: 'rights',
      title: 'My Rights & Duties',
      desc: 'Explore citizen rights, consumer rights, and legal responsibilities.',
      icon: ShieldCheck,
      tone: 'icon-success',
      meta: `${CONSUMER_RIGHTS.length + CITIZEN_RIGHTS.length} rights`,
    },
    {
      id: 'guidance',
      targetTab: 'prep',
      title: 'Complaint Preparation',
      desc: 'Fill out the Complaint Form, save drafts, and verify required proof.',
      icon: ClipboardEdit,
      tone: 'icon-accent',
      meta: `${store.savedDrafts.length} saved drafts`,
    },
    {
      id: 'guidance',
      targetTab: 'steps',
      title: 'Legal Guidance',
      desc: 'Follow simple 6-step complaint guidance or use the beginner wizard.',
      icon: Compass,
      tone: 'icon-warning',
      meta: '6-step process',
    },
  ];

  const dashboardTiles = [
    {
      id: 'categories',
      title: 'Complaint Categories',
      desc: 'Consumer, cybercrime, workplace, public services, fraud, defects, & more.',
      icon: AlertTriangle,
      tone: 'icon-danger',
      meta: `${COMPLAINT_CATEGORIES.length} categories`,
    },
    {
      id: 'documents',
      title: 'Legal Documents',
      desc: 'Sample complaint letters and customizable dispute notice templates.',
      icon: FileText,
      tone: 'icon-primary',
      meta: `${LEGAL_DOCUMENT_TEMPLATES.length} templates`,
    },
    {
      id: 'definitions',
      title: 'Legal Definitions',
      desc: 'Plain-English meanings of MRP, Chargeback, Jurisdiction, & more.',
      icon: BookOpen,
      tone: 'icon-success',
      meta: `${LEGAL_DEFINITIONS.length} key terms`,
    },
    {
      id: 'decisions',
      title: 'Informed Decisions',
      desc: 'Compare refund vs. repair, check seller risks, and act smart.',
      icon: Lightbulb,
      tone: 'icon-warning',
      meta: 'Decision helper',
    },
    {
      id: 'faq',
      title: 'FAQs & Answers',
      desc: 'Simple answers to common questions about legal rights & filings.',
      icon: HelpCircle,
      tone: 'icon-primary',
      meta: `${FAQ_ITEMS.length} FAQs`,
    },
    {
      id: 'support',
      title: 'Help & Support',
      desc: 'App usage guide plus verified official helplines & portals.',
      icon: PhoneCall,
      tone: 'icon-accent',
      meta: 'Helplines & guide',
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div>
          <span className="hero-eyebrow">
            <Sparkles size={13} />
            Claimora Legal Awareness Platform
          </span>
          <h1>
            {store.session && !store.session.isGuest
              ? `Welcome back, ${store.session.name.split(' ')[0]}.`
              : 'Know Your Rights. Prepare Stronger Complaints.'}
          </h1>
          <p>
            Understand your rights, prepare stronger complaints, and organize evidence with confidence. Clear guidance, practical templates, and secure offline access in one place.
          </p>
          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-amber"
              onClick={() => onNavigate('guidance', 'prep')}
            >
              <ClipboardEdit size={17} />
              Open Complaint Form
            </button>
            <button
              type="button"
              className="btn btn-ghost-light"
              onClick={onOpenBeginnerWizard}
            >
              <Compass size={17} />
              Where to Begin
            </button>
            <button
              type="button"
              className="btn btn-ghost-light"
              onClick={() => onNavigate('notifications')}
            >
              <Bell size={17} />
              Alerts {unreadNotifs > 0 ? `(${unreadNotifs})` : ''}
            </button>
          </div>
        </div>

        <div className="hero-stats-panel">
          <div className="hero-stat">
            <div className="hero-stat-num">
              {learnedCount}<span style={{ fontSize: '0.9rem', fontWeight: 600, opacity: 0.8 }}>/{totalLearnable}</span>
            </div>
            <div className="hero-stat-label">Topics learned ({progressPct}%)</div>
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
            <div className="hero-stat-num">{store.completedSteps.length}<span style={{ fontSize: '0.9rem', fontWeight: 600, opacity: 0.8 }}>/6</span></div>
            <div className="hero-stat-label">Guidance steps done</div>
          </div>
        </div>
      </section>

      {/* Home Core 4 Pillars (Prompt 3) */}
      <section style={{ marginBottom: 24 }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Home Quick Access</h2>
            <p className="section-subtitle">
              Core sections: Legal Awareness, My Rights, Complaint Preparation, and Legal Guidance
            </p>
          </div>
        </div>
        <div className="grid-2">
          {homeCorePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={`${pillar.id}-${idx}`}
                className="card card-interactive"
                onClick={() => onNavigate(pillar.id, pillar.targetTab || null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onNavigate(pillar.id, pillar.targetTab || null);
                  }
                }}
              >
                <div className="card-top">
                  <div className={`icon-box ${pillar.tone}`}>
                    <Icon size={20} />
                  </div>
                  <span className="pill pill-primary">{pillar.meta}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {pillar.desc}
                </p>
                <div
                  style={{
                    marginTop: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: 'var(--primary-text)',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                  }}
                >
                  Open {pillar.title} <ArrowRight size={15} />
                </div>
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
              if (e.key === 'Enter' || e.key === ' ') onNavigate('guidance', 'prep');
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

      {/* Dashboard Features Grid */}
      <section style={{ marginBottom: 24 }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">All Legal Awareness Dashboard Tools</h2>
            <p className="section-subtitle">
              Browse dispute categories, sample letters, terms, FAQs, and support
            </p>
          </div>
        </div>
        <div className="grid-3">
          {dashboardTiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.id}
                className="card card-interactive"
                onClick={() => onNavigate(tile.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onNavigate(tile.id);
                }}
              >
                <div className="card-top">
                  <div className={`icon-box ${tile.tone}`}>
                    <Icon size={20} />
                  </div>
                  <span className="pill pill-primary">{tile.meta}</span>
                </div>
                <h3>{tile.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {tile.desc}
                </p>
                <div
                  style={{
                    marginTop: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: 'var(--primary-text)',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                  }}
                >
                  Open section <ArrowRight size={15} />
                </div>
              </div>
            );
          })}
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
                  onClick={() => onNavigate(entry.view || 'dashboard')}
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
