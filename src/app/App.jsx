import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  Bell,
  UserCircle2,
} from 'lucide-react';
import { APP_INFO } from '../data/legalData';
import { useClaimoraStore } from '../hooks/useClaimoraStore';
import { NAV_ITEMS, MOBILE_BOTTOM_NAV, SIMPLE_NAV_ITEMS } from './navigation';
import { ClaimoraLogo } from '../components/common/ClaimoraLogo';
import { AuthView } from '../features/auth/AuthView';
import { DashboardView } from '../features/dashboard/DashboardView';
import { RightsView } from '../features/rights/RightsView';
import { CategoriesView } from '../features/categories/CategoriesView';
import { GuidanceView } from '../features/guidance/GuidanceView';
import { DocumentsView } from '../features/documents/DocumentsView';
import { DefinitionsView } from '../features/definitions/DefinitionsView';
import { LawsView, DecisionsView } from '../features/laws/LawsAndDecisionsView';
import { SavedHistoryView } from '../features/saved/SavedHistoryView';
import { NotificationsView } from '../features/notifications/NotificationsView';
import { ArticlesView } from '../features/articles/ArticlesView';
import { FaqView } from '../features/faq/FaqView';
import { SupportView } from '../features/support/SupportView';
import { SearchResultsView } from '../features/search/SearchResultsView';

export default function App() {
  const store = useClaimoraStore();
  const [activeView, setActiveView] = useState('dashboard');
  const [guidanceTarget, setGuidanceTarget] = useState('guide');
  const [categoryFocus, setCategoryFocus] = useState({ id: null, nonce: 0 });
  const [articleFocus, setArticleFocus] = useState({ id: null, nonce: 0 });
  const [rightsTarget, setRightsTarget] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const searchInputRef = useRef(null);

  const unreadNotifs = store.notifications.filter((n) => !n.read).length;

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onPopState = (e) => {
      if (e.state?.view) {
        setActiveView(e.state.view);
      } else {
        setActiveView('dashboard');
      }
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (viewId, targetItemId = null) => {
    if (viewId === 'categories') {
      setCategoryFocus({
        id:
          typeof targetItemId === 'string' && targetItemId.startsWith('cat-')
            ? targetItemId
            : null,
        nonce: Date.now(),
      });
    }
    if (viewId === 'articles') {
      setArticleFocus({
        id:
          typeof targetItemId === 'string' && targetItemId.startsWith('article-')
            ? targetItemId
            : null,
        nonce: Date.now(),
      });
    }
    if (viewId === 'rights') {
      setRightsTarget(
        typeof targetItemId === 'string' && targetItemId ? targetItemId : null
      );
    }
    if (viewId === 'guidance') {
      setGuidanceTarget(
        typeof targetItemId === 'string' && targetItemId
          ? targetItemId
          : 'guide'
      );
    }
    if (viewId !== activeView) {
      window.history.pushState({ view: viewId }, '');
    }
    setActiveView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (val) => {
    const safeVal = String(val || '').slice(0, 120);
    setSearchQuery(safeVal);
    if (safeVal.trim().length > 0 && activeView !== 'search') {
      setActiveView('search');
    }
  };

  const openBeginnerWizard = () => {
    setGuidanceTarget('wizard');
    setActiveView('guidance');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!store.hydrated) {
    return (
      <div className="app-shell auth-shell">
        <div className="card" style={{ maxWidth: 420, margin: '0 auto', textAlign: 'center', padding: 28 }}>
          <div className="logo-center" style={{ marginBottom: 14 }}>
            <ClaimoraLogo size={56} />
          </div>
          <h2 style={{ marginBottom: 6 }}>Loading {APP_INFO.name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Preparing your secure local database...
          </p>
        </div>
      </div>
    );
  }

  // Show Login / Register gate on first visit until user signs in or chooses Guest
  if (!store.session) {
    return (
      <div className="app-shell auth-shell">
        <div className="auth-top">
          <button
            type="button"
            className="icon-pill-btn"
            onClick={store.toggleTheme}
            aria-label="Toggle color theme"
            title={store.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {store.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{store.theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
          </button>
        </div>
        <div className="auth-card">
          <AuthView
            store={store}
            onNotify={showToast}
            onDone={() => setActiveView('dashboard')}
          />
        </div>
        {toast && (
          <div className="toast" role="status" aria-live="polite">
            <CheckCircle2 size={16} color="#7CC2FF" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div
        className={`mobile-drawer-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="brand-row">
          <div
            className="brand"
            onClick={() => handleNavigate('dashboard')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleNavigate('dashboard');
            }}
          >
            <ClaimoraLogo size={42} className="brand-mark-svg" />
            <div>
              <div className="brand-title">{APP_INFO.name}</div>
              <div className="brand-sub">Consumer Legal Awareness</div>
            </div>
          </div>
          <button
            type="button"
            className="mobile-menu-btn sidebar-close-btn"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '0 10px 10px', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--sidebar-muted)' }}>
          Navigation
        </div>
        <nav className="nav-list" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            const badgeCount =
              item.id === 'saved'
                ? store.savedItems.length + store.savedDrafts.length
                : item.id === 'notifications'
                ? unreadNotifs
                : 0;

            return (
              <button
                key={item.id}
                type="button"
                className={`nav-btn ${active ? 'active' : ''}`}
                onClick={() => handleNavigate(item.id)}
              >
                <span className="nav-btn-left">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </span>
                {badgeCount > 0 && <span className="nav-badge">{badgeCount}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="disclaimer-mini">{APP_INFO.disclaimer}</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={20} />
          </button>

          <div className="search-bar-wrap">
            <Search size={17} className="search-icon" />
            <input
              ref={searchInputRef}
              type="search"
              className="search-input"
              placeholder="Search rights, categories, templates, FAQs... (/)"
              maxLength={120}
              value={searchQuery}
              onFocus={() => {
                if (activeView !== 'search' && searchQuery.trim()) {
                  setActiveView('search');
                }
              }}
              onChange={(e) => handleSearchChange(e.target.value)}
              aria-label="Search legal information"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery('');
                  if (activeView === 'search') setActiveView('dashboard');
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => handleNavigate('notifications')}
              aria-label="Notifications"
            >
              <Bell size={16} />
              <span className="hide-mobile">Alerts</span>
              {unreadNotifs > 0 && <span className="nav-badge">{unreadNotifs}</span>}
            </button>

            <button
              type="button"
              className="icon-pill-btn hide-mobile"
              onClick={() => handleNavigate('account')}
              aria-label="Account"
            >
              <UserCircle2 size={16} />
              <span>
                {store.session.isGuest
                  ? 'Sign In'
                  : store.session.name.split(' ')[0]}
              </span>
            </button>

            <button
              type="button"
              className="icon-pill-btn"
              onClick={store.toggleTheme}
              aria-label="Toggle color theme"
              title={store.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {store.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              <span className="hide-mobile">{store.theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </header>

        <main className="page-content">
          {activeView === 'dashboard' && (
            <DashboardView
              store={store}
              onNavigate={handleNavigate}
              onOpenBeginnerWizard={openBeginnerWizard}
              simpleNavItems={SIMPLE_NAV_ITEMS}
              activeView={activeView}
            />
          )}
          {activeView === 'rights' && (
            <RightsView
              store={store}
              onNotify={showToast}
              onNavigate={handleNavigate}
              focusTarget={rightsTarget}
            />
          )}
          {activeView === 'categories' && (
            <CategoriesView
              key={`categories-${categoryFocus.nonce}`}
              store={store}
              onNotify={showToast}
              onNavigate={handleNavigate}
              initialCategoryId={categoryFocus.id}
            />
          )}
          {activeView === 'guidance' && (
            <GuidanceView
              store={store}
              onNotify={showToast}
              onNavigate={handleNavigate}
              focusTarget={guidanceTarget}
            />
          )}
          {activeView === 'documents' && (
            <DocumentsView store={store} onNotify={showToast} />
          )}
          {activeView === 'definitions' && (
            <DefinitionsView store={store} onNotify={showToast} />
          )}
          {activeView === 'laws' && (
            <LawsView store={store} onNotify={showToast} />
          )}
          {activeView === 'decisions' && (
            <DecisionsView
              store={store}
              onNotify={showToast}
              onNavigate={handleNavigate}
            />
          )}
          {activeView === 'saved' && (
            <SavedHistoryView
              store={store}
              onNavigate={handleNavigate}
              onNotify={showToast}
            />
          )}
          {activeView === 'notifications' && (
            <NotificationsView
              store={store}
              onNotify={showToast}
              onNavigate={handleNavigate}
            />
          )}
          {activeView === 'articles' && (
            <ArticlesView
              key={`articles-${articleFocus.nonce}`}
              store={store}
              onNotify={showToast}
              initialArticleId={articleFocus.id}
            />
          )}
          {activeView === 'faq' && (
            <FaqView store={store} onNotify={showToast} />
          )}
          {activeView === 'support' && (
            <SupportView store={store} onNotify={showToast} />
          )}
          {activeView === 'account' && (
            <AuthView
              store={store}
              onNotify={showToast}
              onDone={() => handleNavigate('dashboard')}
            />
          )}
          {activeView === 'search' && (
            <SearchResultsView
              query={searchQuery}
              store={store}
              onNavigate={handleNavigate}
              onNotify={showToast}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="bottom-nav" aria-label="Quick mobile navigation">
        {MOBILE_BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`bottom-nav-btn ${active ? 'active' : ''}`}
              onClick={() => handleNavigate(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="#7CC2FF" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
