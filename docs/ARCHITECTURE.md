# Claimora Architecture

Claimora is a React 19 + Vite 6 web application packaged for Android with Capacitor 9. It uses a **feature-first modular structure** so domain screens, shared UI, state, persistence, data, and utilities each have a clear home.

## 1. High-level layout

```text
Source-Code/
├── docs/
│   ├── ARCHITECTURE.md             # This file: structure, boundaries, conventions
│   └── IMPLEMENTATION_PLAN.md      # Audit, gaps, and milestone roadmap
├── android/                        # Capacitor Android native wrapper (Java/Kotlin + Gradle)
├── src/
│   ├── main.jsx                    # Entry point: mounts <App /> and loads theme.css
│   ├── app/                        # Application shell and wiring
│   │   ├── App.jsx                 # Root component: session gate, navigation shell, view switch
│   │   ├── navigation.js           # NAV_ITEMS, SIMPLE_NAV_ITEMS, MOBILE_BOTTOM_NAV
│   │   └── navigation.test.mjs     # Unit tests for navigation config
│   ├── components/
│   │   └── common/                 # Reusable cross-feature UI components
│   │       ├── ActionControls.jsx  # Save/bookmark and mark-learned controls
│   │       └── ClaimoraLogo.jsx    # Inline SVG shield-and-scales logo + wordmark
│   ├── features/                   # Domain feature modules (one folder per domain)
│   │   ├── auth/AuthView.jsx
│   │   ├── dashboard/DashboardView.jsx
│   │   ├── categories/CategoriesView.jsx
│   │   ├── rights/RightsView.jsx               # 4 tabs: Basic Citizen Rights (default), Citizen Responsibilities, Consumer Rights, Consumer Duties
│   │   ├── rights/rightsLogic.js               # Pure group/search filter and tab/deep-link target helpers for RightsView
│   │   ├── rights/rightsLogic.test.mjs         # Unit tests for citizen rights dataset, filters, tab logic, and search
│   │   ├── rights/citizenResponsibilities.test.mjs # Unit tests for citizen responsibilities dataset, filters, deep-link routing, and search
│   │   ├── guidance/GuidanceView.jsx
│   │   ├── documents/DocumentsView.jsx
│   │   ├── definitions/DefinitionsView.jsx
│   │   ├── laws/LawsAndDecisionsView.jsx   # Exports LawsView and DecisionsView
│   │   ├── saved/SavedHistoryView.jsx
│   │   ├── notifications/NotificationsView.jsx
│   │   ├── faq/FaqView.jsx
│   │   ├── support/SupportView.jsx
│   │   └── search/SearchResultsView.jsx
│   ├── hooks/
│   │   └── useClaimoraStore.js      # Central application state and user actions hook
│   ├── services/
│   │   └── db.js                   # IndexedDB persistence + legacy localStorage migration
│   ├── data/
│   │   └── legalData.js            # Static legal education content and metadata (17 exports; 12 CITIZEN_RIGHTS, 12 CITIZEN_RESPONSIBILITIES, 36 LEGAL_DEFINITIONS)
│   ├── utils/                      # Pure helpers and colocated unit tests
│   │   ├── authUtils.js            # Email/text sanitization, validation, PBKDF2/legacy hashing
│   │   ├── authUtils.test.mjs
│   │   ├── searchIndex.js          # 116-entry search corpus builder and query function
│   │   ├── searchIndex.test.mjs
│   │   └── searchIndex.edge.test.mjs
│   └── styles/
│       └── theme.css               # CSS design tokens, light/dark theme, component classes
├── capacitor.config.json           # Capacitor config: appId com.claimora.app, webDir dist
├── vite.config.js                  # Vite config (base './', React plugin)
├── index.html                      # HTML entry loading /src/main.jsx
├── package.json                    # Scripts: dev, build, preview, test
└── AGENTS.md                       # Developer/agent rules and toolchain notes
```

## 2. Layer responsibilities and dependency rules

| Layer | Responsibility | May import from | Must not import from |
|---|---|---|---|
| `app/` | Session/hydration gate, navigation state, browser history sync, global search bar, badges, toasts, wiring props to feature views | `features/`, `components/`, `hooks/`, `data/`, `app/navigation.js` | `services/db.js` directly (go through store) |
| `features/<domain>/` | One user-facing screen/domain experience; local UI state; calls store actions passed via props | `data/`, `utils/`, `components/common/`, `hooks/` (read-only helpers if needed) | Other `features/*` modules; `app/App.jsx`; `services/db.js` directly |
| `components/common/` | Presentational, reusable UI controls with no domain routing knowledge | React libraries, props | `app/`, `features/` |
| `hooks/` | Shared stateful logic (`useClaimoraStore`), coordinating auth, session, saved items, drafts, history, notifications | `services/`, `utils/`, `data/` | UI components or `app/` |
| `services/` | Side-effecting I/O boundaries (IndexedDB now; external APIs or Capacitor plugins later) | Browser/Capacitor APIs | React components or view code |
| `data/` | Pure static domain content and metadata | Nothing internal (pure data) | Components, hooks, services |
| `utils/` | Pure, testable helper functions (auth crypto/validation, search) | `data/` where needed for corpus building | React state, DOM side effects, `services/` |

### Key dependency flow

```text
main.jsx
  -> app/App.jsx (+ app/navigation.js)
       -> features/<domain>/*  (receive store slice + callbacks via props)
            -> components/common/ActionControls.jsx
            -> data/legalData.js
            -> utils/searchIndex.js (search feature only)
       -> hooks/useClaimoraStore.js
            -> services/db.js     (IndexedDB read/write)
            -> utils/authUtils.js (validation, PBKDF2 hashing/verification)
            -> data/legalData.js  (initial notifications)
```

## 3. Navigation model

- Navigation is custom, not React Router: `activeView` in `src/app/App.jsx` plus `window.history.pushState` and a `popstate` listener.
- `src/app/navigation.js` exports:
  - `NAV_ITEMS` — 13 sidebar items (`dashboard`, `laws`, `rights`, `guidance`, `categories`, `documents`, `definitions`, `decisions`, `saved`, `notifications`, `faq`, `support`, `account`).
  - `SIMPLE_NAV_ITEMS` — 5-item simple navigation shown on Home (quick bar and menu cards): Home (`dashboard`), Legal Rights (`rights`), Complaints (`categories`), Guidance (`guidance`), Profile (`account`).
  - `MOBILE_BOTTOM_NAV` — aliases `SIMPLE_NAV_ITEMS` (`dashboard`, `rights`, `categories`, `guidance`, `account`) so mobile bottom navigation matches the simple navigation menu.
- Global search is a view state (`activeView === 'search'`) fed by `searchQuery` into `SearchResultsView`.
- Deep-link item IDs are passed through `onNavigate(viewId, targetItemId)`: `categories` honors `cat-*` IDs via `categoryFocusId`, `guidance` honors `wizard`/`prep`/`steps`, and `rights` honors the four tab IDs (`citizen-rights`, `citizen-responsibilities`, `consumer-rights`, `responsibilities`) and item IDs (`cit-*`, `cresp-*`, `right-*`, `resp-*`) via `rightsTarget` / `focusTarget` (`resolveRightsTarget` in `rightsLogic.js` opens the matching tab, clears filters, highlights the card, records item history, and scrolls it into view). `DashboardView` "More sections" chips support an optional `targetId` (the Home Citizen Responsibilities chip passes `('rights', 'citizen-responsibilities')`). `SearchResultsView`, `SavedHistoryView`, and `DashboardView` recent activity pass item IDs back into `onNavigate`.
- To add a new sidebar screen:
  1. Create `src/features/<domain>/<Domain>View.jsx`.
  2. Add its entry to `src/app/navigation.js` (with its `lucide-react` icon).
  3. Import it and render its branch inside `<main className="page-content">` in `src/app/App.jsx`.

## 4. State, data, and offline model

- **Content:** 100% offline static data from `src/data/legalData.js`; search builds a 116-entry in-memory corpus across 12 types via `src/utils/searchIndex.js`.
- **Citizen rights plain-language model:** `CITIZEN_RIGHTS` (12 entries, original 4 IDs preserved) keeps `title`/`badge`/`summary`/`details`/`example`/`actionTip` for compatibility and adds `group` (`equality`, `freedom`, `safety`, `knowledge`, `justice`), `legalBasis`, `appliesTo`, `inSimpleWords`, `keyPoints` (3+ daily-life bullets), and `whereToSeekHelp` (verified official helplines such as NALSA 15100, emergency 112, cybercrime 1930, women 181, Childline 1098, Elderline 14567, NHRC 14433). `RightsView` defaults to `citizen-rights` with local keyword + group filtering via `rightsLogic.js` and keeps Save / Mark Learned via `ActionControls`.
- **Citizen responsibilities model:** `CITIZEN_RESPONSIBILITIES` (12 entries, 3 legacy IDs `cresp-law`, `cresp-cyber`, `cresp-truth` and base fields preserved) adds `group` (`constitution`, `law-safety`, `tax-honesty`, `community`, `digital-civic` via `CITIZEN_DUTY_GROUPS`), `kind` duty-type label, `inSimpleWords`, `legalBasis`, `appliesTo`, `keyPoints`, and `consequenceIfIgnored`. It is rendered in the `citizen-responsibilities` tab of `RightsView` with the same keyword + group filter pattern and `.duty-ignore-box` consequence callouts. The section distinguishes Article 51A Fundamental Duties (11 clauses) from statutory legal duties and civic habits, and notes that voting is a statutory right under Section 62 of the Representation of the People Act, 1951 plus a civic responsibility rather than an Article 51A duty. The `responsibilities` tab is labeled Consumer Duties and lists `CONSUMER_RESPONSIBILITIES` (5) with a cross-link back to Citizen Responsibilities.
- **User state:** Managed in `src/hooks/useClaimoraStore.js` and persisted per user (`email` or `guest`) in IndexedDB database `claimora_db` (`users`, `userState`, `meta` stores) through `src/services/db.js`.
- **Authentication:** Local-only credential store in `users` using PBKDF2-SHA256 (120,000 iterations, 32-hex salt) from `src/utils/authUtils.js`. Legacy SHA-256 hashes upgrade transparently on successful login. This is prototype-grade local auth, not a server account system.
- **Styling:** Plain CSS variables and component classes in `src/styles/theme.css`, toggled by `data-theme` (`light`/`dark`). Palette is navy (`#0B1F3D` / `#133A6B`), white (`#FFFFFF`), and light blue (`#7CC2FF` / `#E3EFFE` / `#E6F3FF`), with a navy sidebar in both modes. Use `var(--primary-text)` for navy/blue text and icons on surfaces, `var(--on-primary)` for text on solid `--primary` buttons, and keep semantic `--success`/`--danger`/`--warning` tokens for status badges. Do not introduce Tailwind or Material UI without an explicit decision.

## 5. Testing conventions

- Unit tests use Node's built-in test runner (`node:test` + `node:assert/strict`), ESM `.mjs` files colocated next to the module under test in `src/utils/`, plus pure non-DOM tests `src/app/navigation.test.mjs` (navigation config), `src/features/rights/rightsLogic.test.mjs` (citizen rights dataset, filters, tab target logic, and search indexing), and `src/features/rights/citizenResponsibilities.test.mjs` (citizen responsibilities dataset, group counts, filters, deep-link routing, and search indexing) — 21 tests total.
- Run all tests from the project root with `npm.cmd test` (alias for `node --test`, which auto-discovers `*.test.mjs` and skips `node_modules/`).
- Keep `utils/` and `data/` pure so tests run in Node without a browser, IndexedDB, or DOM. For future store tests, inject/mock the `services/db.js` boundary rather than modifying production exports.

## 6. Non-destructive build and packaging conventions

- Normal production web build: `npm.cmd run build` writes `dist/`.
- Verification build that preserves existing `dist/`:
  `npm.cmd run build -- --outDir <fresh-temp-dir> --emptyOutDir=false`
- `android/` is generated and maintained through Capacitor (`npx cap sync android` copies `dist/` into the native wrapper and updates plugins). Do not commit `android/local.properties` or Gradle build outputs. Use `JAVA_HOME` and `ANDROID_HOME` session variables documented in `AGENTS.md` before Gradle builds.

## 7. Repository boundaries

The canonical repository is this inner `Source-Code` repository (`origin` = `Claimora.git`). The parent `Common-Template-main` wrapper is a separate Git repository with its own index and template scripts. Never run Claimora `git add` or `/commit` from the parent wrapper.
