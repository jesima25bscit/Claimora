import React, { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  AlertTriangle,
  Compass,
  BookOpen,
  Scale,
  Lightbulb,
  Bookmark,
  PhoneCall,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  FileText,
  HelpCircle,
  Bell,
  UserCircle2,
} from 'lucide-react';
import { APP_INFO } from './data/legalData';
import { useClaimoraStore } from './hooks/useClaimoraStore';
import { AuthView } from './components/AuthView';
import { DashboardView } from './components/DashboardView';
import { RightsView } from './components/RightsView';
import { CategoriesView } from './components/CategoriesView';
import { GuidanceView } from './components/GuidanceView';
import { DocumentsView } from './components/DocumentsView';
import { DefinitionsView } from './components/DefinitionsView';
import { LawsView, DecisionsView } from './components/LawsAndDecisionsView';
import { SavedHistoryView } from './components/SavedHistoryView';
import { NotificationsView } from './components/NotificationsView';
import { FaqView } from './components/FaqView';
import { SupportView } from './components/SupportView';
import { SearchResultsView } from './components/SearchResultsView';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home & Dashboard', icon: LayoutDashboard },
  { id: 'laws', label: 'Legal Awareness', icon: Scale },
  { id: 'rights', label: 'Rights & Duties', icon: ShieldCheck },
  { id: 'guidance', label: 'Complaint Form & Guide', icon: Compass },
  { id: 'categories', label: 'Complaint Categories', icon: AlertTriangle },
  { id: 'documents', label: 'Legal Documents', icon: FileText },
  { id: 'definitions', label: 'Legal Terms', icon: BookOpen },
  { id: 'decisions', label: 'Informed Decisions', icon: Lightbulb },
  { id: 'saved', label: 'History & Saved', icon: Bookmark },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'faq', label: 'FAQs', icon: HelpCircle },
  { id: 'support', label: 'Help & Support', icon: PhoneCall },
  { id: 'account', label: 'Account / Login', icon: UserCircle2 },
];

const MOBILE_BOTTOM_NAV = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'rights', label: 'Rights', icon: ShieldCheck },
  { id: 'guidance', label: 'Complaint', icon: Compass },
  { id: 'documents', label: 'Docs', icon: FileText },
  { id: 'saved', label: 'History', icon: Bookmark },
];

export default function App() {
  const store = useClaimoraStore();
  const [activeView, setActiveView] = useState('dashboard');
  const [guidanceInitialTab, setGuidanceInitialTab] = useState('prep');
  const [categoryFocusId, setCategoryFocusId] = useState(null);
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
    if (viewId === 'categories' && targetItemId?.startsWith('cat-')) {
      setCategoryFocusId(targetItemId);
    }
    if (
      viewId === 'guidance' &&
      (targetItemId === 'wizard' ||
        targetItemId === 'prep' ||
        targetItemId === 'steps')
    ) {
      setGuidanceInitialTab(targetItemId);
    } else if (viewId === 'guidance') {
      setGuidanceInitialTab('steps');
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
    setGuidanceInitialTab('wizard');
    setActiveView('guidance');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!store.hydrated) {
    return (
      <div className="app-shell auth-shell">
        <div className="card" style={{ maxWidth: 420, margin: '0 auto', textAlign: 'center', padding: 28 }}>
          <div className="brand-mark brand-mark-lg" style={{ margin: '0 auto 14px' }}>
            <Scale size={24} />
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
            <CheckCircle2 size={16} color="#4ade80" />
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
            <div className="brand-mark" aria-hidden="true">
              <Scale size={22} />
            </div>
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

        <div style={{ padding: '0 10px 10px', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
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
            />
          )}
          {activeView === 'rights' && (
            <RightsView store={store} onNotify={showToast} />
          )}
          {activeView === 'categories' && (
            <CategoriesView
              store={store}
              onNotify={showToast}
              onNavigate={handleNavigate}
              initialCategoryId={categoryFocusId}
            />
          )}
          {activeView === 'guidance' && (
            <GuidanceView
              store={store}
              onNotify={showToast}
              onNavigate={handleNavigate}
              initialTab={guidanceInitialTab}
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
          <CheckCircle2 size={16} color="#4ade80" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
