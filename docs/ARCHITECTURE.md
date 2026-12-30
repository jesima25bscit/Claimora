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
│   │   ├── dashboard/DashboardView.jsx           # Home overview, simple nav, and 4 featured Complaint Categories cards
│   │   ├── categories/CategoriesView.jsx         # 4 core category cards, group filters, keyword search, and category playbook detail
│   │   ├── categories/categoryLogic.js           # Pure group/search filter, count, and featured-category helpers for CategoriesView
│   │   ├── categories/categoryLogic.test.mjs     # Unit tests for category dataset, filters, group counts, and search indexing
│   │   ├── rights/RightsView.jsx               # 4 tabs: Basic Citizen Rights (default), Citizen Responsibilities, Consumer Rights, Consumer Duties
│   │   ├── rights/rightsLogic.js               # Pure group/search filter and tab/deep-link target helpers for RightsView
│   │   ├── rights/rightsLogic.test.mjs         # Unit tests for citizen rights dataset, filters, tab logic, and search
│   │   ├── rights/citizenResponsibilities.test.mjs # Unit tests for citizen responsibilities dataset, filters, deep-link routing, and search
│   │   ├── guidance/GuidanceView.jsx           # 4 tabs: guide (default), prep, steps, wizard
│   │   ├── guidance/guidanceLogic.js           # Pure tab/target/progress and history-info helpers for GuidanceView
│   │   ├── guidance/guidanceLogic.test.mjs     # Unit tests for guide datasets, helpers, target routing, and search
│   │   ├── guidance/complaintFormLogic.js      # Pure validation, completion, and preview-text helpers for the prep complaint form
│   │   ├── guidance/complaintFormLogic.test.mjs # Unit tests for complaint form fields, validation, completion, and preview text
│   │   ├── guidance/documentChecklistLogic.js  # Pure progress, filter, lookup, and text-export helpers for the document checklist
│   │   ├── guidance/documentChecklistLogic.test.mjs # Unit tests for document checklist dataset, progress, filters, deep links, and search
│   │   ├── documents/DocumentsView.jsx
│   │   ├── definitions/DefinitionsView.jsx
│   │   ├── laws/LawsAndDecisionsView.jsx   # Exports LawsView and DecisionsView
│   │   ├── saved/SavedHistoryView.jsx
│   │   ├── saved/savedDraftsLogic.js # Pure search, date sorting, full-record details, and text export for saved drafts
│   │   ├── saved/savedDraftsLogic.test.mjs # Unit tests for saved draft filters, sorting, details, and text export
│   │   ├── notifications/NotificationsView.jsx
│   │   ├── articles/ArticlesView.jsx
│   │   ├── articles/articlesLogic.js # Pure article category counts, filtering, lookup, safe .txt export
│   │   ├── articles/articlesLogic.test.mjs # Unit tests for article dataset, filters, lookup, and text export
│   │   ├── faq/FaqView.jsx
│   │   ├── faq/faqLogic.js # Pure FAQ topic counts, topic list, keyword filter, and search text helper
│   │   ├── faq/faqLogic.test.mjs # Unit tests for FAQ topics, plain-language answers, and filters
│   │   ├── support/SupportView.jsx
│   │   └── search/SearchResultsView.jsx
│   ├── hooks/
│   │   └── useClaimoraStore.js      # Central application state and user actions hook
│   ├── services/
│   │   └── db.js                   # IndexedDB persistence + legacy localStorage migration
│   ├── data/
│   │   └── legalData.js            # Static legal education content and metadata (24 exports; 4 APP_UPDATE_NOTIFICATIONS, 6 EDUCATIONAL_ARTICLES, 18 FAQ_ITEMS, 12 CITIZEN_RIGHTS, 12 CITIZEN_RESPONSIBILITIES, 36 LEGAL_DEFINITIONS, 24-item COMPLAINT_DOCUMENT_CHECKLIST, 4 COMPLAINT_ROUTES, 7 COMPLAINT_PREPARATION_GUIDE, 8 COMPLAINT_LETTER_PARTS, COMPLAINT_LETTER_TEMPLATE)
│   ├── utils/                      # Pure helpers and colocated unit tests
│   │   ├── authUtils.js            # Email/text sanitization, validation, PBKDF2/legacy hashing
│   │   ├── authUtils.test.mjs
│   │   ├── notificationLogic.js # Pure notification filters/counts, saved-record builders, and safe navigation actions
│   │   ├── notificationLogic.test.mjs
│   │   ├── searchIndex.js          # 151-entry search corpus builder and query function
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
  - `NAV_ITEMS` — 14 sidebar items (`dashboard`, `laws`, `articles`, `rights`, `guidance`, `categories`, `documents`, `definitions`, `decisions`, `saved`, `notifications`, `faq`, `support`, `account`).
  - `SIMPLE_NAV_ITEMS` — 5-item simple navigation shown on Home (quick bar and menu cards): Home (`dashboard`), Legal Rights (`rights`), Complaints (`categories`), Guidance (`guidance`), Profile (`account`).
  - `MOBILE_BOTTOM_NAV` — aliases `SIMPLE_NAV_ITEMS` (`dashboard`, `rights`, `categories`, `guidance`, `account`) so mobile bottom navigation matches the simple navigation menu.
- Global search is a view state (`activeView === 'search'`) fed by `searchQuery` into `SearchResultsView`.
- Deep-link item IDs are passed through `onNavigate(viewId, targetItemId)`:
  - `categories` honors `cat-*` IDs via `categoryFocus` (`{ id, nonce }` in `App.jsx`) passed as `initialCategoryId` with `key={`categories-${categoryFocus.nonce}`}` so repeat clicks on the same category (including from Home's featured category cards, global search, saved items, or history) reset group/search filters in `CategoriesView`, select the matching category, and smooth-scroll to `#category-detail-card`. Bare `onNavigate('categories')` (`targetItemId = null`) passes `id: null` and opens the default view.
  - `guidance` passes `guidanceTarget` in `App.jsx` as `focusTarget` to `GuidanceView` (`resolveGuidanceTarget` in `guidanceLogic.js`): tab IDs `guide`, `prep`, `steps`, `wizard` open that tab (bare `'guidance'` opens default `guide`; `openBeginnerWizard` passes `wizard`), `step-*` (`COMPLAINT_STEPS`) opens `steps` and highlights/scrolls to the step card, `req-*` (`REQUIRED_INFORMATION`) opens `prep` and highlights/scrolls to the checklist group card, `docgroup-*` (`COMPLAINT_DOCUMENT_CHECKLIST` groups) and `doc-*` (individual document items) open `prep` on the Commonly Required Documents Checklist (resetting its filter and keyword search so the target is rendered), highlight/scroll to the group card (`guide-card-docgroup-*`) or item row (`guide-card-doc-*`), and record `'Required Document'` history, and `guide-step-*` or `route-*` opens `guide` (selecting/highlighting the route card or walkthrough step card, recording item history and scrolling into view). `req-*` search results previously fell through to `steps` — now resolved to `prep`.
  - `rights` honors the four tab IDs (`citizen-rights`, `citizen-responsibilities`, `consumer-rights`, `responsibilities`) and item IDs (`cit-*`, `cresp-*`, `right-*`, `resp-*`) via `rightsTarget` / `focusTarget` (`resolveRightsTarget` in `rightsLogic.js` opens the matching tab, clears filters, highlights the card, records item history, and scrolls it into view).
  - `articles` honors `article-*` IDs via `articleFocus` (`{ id, nonce }` in `App.jsx`) passed as `initialArticleId` with `key={`articles-${articleFocus.nonce}`}` so repeat clicks from global search, saved items, or history open the matching article, select its category, highlight the card, and scroll it into view.
  - `DashboardView` "More sections" chips support an optional `targetId` (the Home Citizen Responsibilities chip passes `('rights', 'citizen-responsibilities')`). `SearchResultsView`, `SavedHistoryView`, and `DashboardView` recent activity pass item IDs back into `onNavigate`.
- To add a new sidebar screen:
  1. Create `src/features/<domain>/<Domain>View.jsx`.
  2. Add its entry to `src/app/navigation.js` (with its `lucide-react` icon).
  3. Import it and render its branch inside `<main className="page-content">` in `src/app/App.jsx`.

## 4. State, data, and offline model

- **Content:** 100% offline static data from `src/data/legalData.js`; search builds a 151-entry in-memory corpus across 13 types via `src/utils/searchIndex.js` (`Complaint Step` count is 17: 6 legacy `COMPLAINT_STEPS` + 7 `COMPLAINT_PREPARATION_GUIDE` + 4 `COMPLAINT_ROUTES`; `Required Document` count is 13 group entries: 5 `REQUIRED_INFORMATION` groups + 8 `COMPLAINT_DOCUMENT_CHECKLIST` groups). `FAQ_ITEMS` has 18 plain-language entries tagged with `topic` (`Legal Basics`, `Consumer Rights`, `Complaint Process`, `Using Claimora`); `FaqView` offers topic chips with counts, expand/collapse all, and local search via pure `faqLogic.js`, and global search includes FAQ topic text. `EDUCATIONAL_ARTICLES` has 6 beginner articles across 4 categories (`Legal Basics`, `Consumer Rights`, `Complaint Basics`, `Everyday Law`) with `readingMinutes`, `summary`, `inSimpleWords`, 3 `sections`, and `keyTakeaways`; `ArticlesView` offers category chips, local search, `ActionControls`, and safe `.txt` export via pure `articlesLogic.js`, and global search indexes full article text under `Legal Article` with `article-*` deep links.
- **Citizen rights plain-language model:** `CITIZEN_RIGHTS` (12 entries, original 4 IDs preserved) keeps `title`/`badge`/`summary`/`details`/`example`/`actionTip` for compatibility and adds `group` (`equality`, `freedom`, `safety`, `knowledge`, `justice`), `legalBasis`, `appliesTo`, `inSimpleWords`, `keyPoints` (3+ daily-life bullets), and `whereToSeekHelp` (verified official helplines such as NALSA 15100, emergency 112, cybercrime 1930, women 181, Childline 1098, Elderline 14567, NHRC 14433). `RightsView` defaults to `citizen-rights` with local keyword + group filtering via `rightsLogic.js` and keeps Save / Mark Learned via `ActionControls`.
- **Citizen responsibilities model:** `CITIZEN_RESPONSIBILITIES` (12 entries, 3 legacy IDs `cresp-law`, `cresp-cyber`, `cresp-truth` and base fields preserved) adds `group` (`constitution`, `law-safety`, `tax-honesty`, `community`, `digital-civic` via `CITIZEN_DUTY_GROUPS`), `kind` duty-type label, `inSimpleWords`, `legalBasis`, `appliesTo`, `keyPoints`, and `consequenceIfIgnored`. It is rendered in the `citizen-responsibilities` tab of `RightsView` with the same keyword + group filter pattern and `.duty-ignore-box` consequence callouts. The section distinguishes Article 51A Fundamental Duties (11 clauses) from statutory legal duties and civic habits, and notes that voting is a statutory right under Section 62 of the Representation of the People Act, 1951 plus a civic responsibility rather than an Article 51A duty. The `responsibilities` tab is labeled Consumer Duties and lists `CONSUMER_RESPONSIBILITIES` (5) with a cross-link back to Citizen Responsibilities.
- **Complaint category model (`categories` feature):** `COMPLAINT_CATEGORIES` (8 entries; original IDs, `name` strings — including `'Consumer Complaints'` used by draft defaults — and legacy fields `shortLabel`/`severity`/`color`/`summary`/`warningSigns`/`immediateActions`/`evidenceNeeded`/`typicalRemedies` preserved) are ordered with the 4 core areas first (`cat-consumer`, `cat-cybercrime`, `cat-public`, `cat-workplace`), followed by `cat-defective`, `cat-overcharging`, `cat-misleading`, `cat-fraud`. Each adds `group` (`consumer` (4), `cybercrime` (2), `public` (1), `workplace` (1)), `inSimpleWords` (≤45 words), `examples` (4–5 situations), `timeLimit`, `whereToFile` (2–3 `{ name, detail, helpline?, website? }` entries using only verified official hosts `consumerhelpline.gov.in`, `e-jagriti.gov.in`, `cybercrime.gov.in`, `pgportal.gov.in`, `rtionline.gov.in` (Central Government RTI only), `www.labour.gov.in`), and `recommendedRouteId` linking into `COMPLAINT_ROUTES`. `categoryLogic.js` (`CATEGORY_GROUPS`, `FEATURED_CATEGORY_IDS`, `getFeaturedCategories`, `findComplaintCategory`, `getCategoryGroupLabel`, `getCategoryGroupCounts`, `filterComplaintCategories`) is pure and takes data arrays as arguments (no cross-feature imports). `CategoriesView` renders 4 featured cards, a group-filter + keyword-search bar with counts and empty-state reset, and the active playbook detail card (plain-English summary, examples, 4 quadrants, time limits, official links/helplines, route/prep navigation buttons, `ActionControls`, and `recordHistory` with `type: 'Complaint Category'`). Home (`DashboardView`) also renders a 4-card Complaint Categories section using its own local `HOME_FEATURED_CATEGORIES` config (never importing from `features/categories/`).
- **Complaint preparation guide model (`guidance` feature):** `GuidanceView` has 4 tabs:
  - `guide` (`How to Prepare a Complaint`, default) — intro/disclaimer card, a 4-route selector from `COMPLAINT_ROUTES` (`route-consumer`, `route-cyber-fraud`, `route-ombudsman`, `route-civic-work`; each with `label`, `title`, `badge`, `urgency`, `summary`, `legalBasis`, `categoryId`, `ladder` of `{ level, name, detail, waitRule }`, `timeLimit`, `keyDocuments`, and `channels` with verified official URLs such as `consumerhelpline.gov.in`, `cybercrime.gov.in`, `cms.rbi.org.in`, `e-jagriti.gov.in`, `pgportal.gov.in`), and a 7-step walkthrough `COMPLAINT_PREPARATION_GUIDE` (`guide-step-1`..`guide-step-7` with `number`, `title`, `duration`, `inSimpleWords`, `actions`, `avoidMistake`, `output`, `legalNote`). Step 4 also renders the 8-part letter anatomy `COMPLAINT_LETTER_PARTS`, and a separate card shows copyable `COMPLAINT_LETTER_TEMPLATE`. Reviewed-step progress is local component state (not persisted in IndexedDB, so no schema change).
  - `prep` (`Complaint Form & Prep`) — Complaint Preparation Form with 4 required core fields `Name`, `Category` (select from `COMPLAINT_CATEGORIES`), `Subject`, and `Description` (labels and HTML `name` attributes `name`/`category`/`subject`/`description`, DOM IDs `prep-name`/`prep-cat`/`prep-subject`/`prep-summary`), stored in existing `complaintDraft` keys `complainantName`/`category`/`subject`/`issueSummary` so IndexedDB drafts, `saveComplaintDraft`, and `SavedHistoryView` "Open in Form" (`loadDraftIntoForm` → `guidance`/`prep`) work unchanged. Optional fields (`sellerName`, `orderRef`, `purchaseDate`, `amount`, `remedySought`) sit under an `Optional Details` divider. Pure helpers live in `complaintFormLogic.js` (`COMPLAINT_FORM_LIMITS` 80/60/140/2000 matching store clamps, `COMPLAINT_REQUIRED_FIELDS`, `COMPLAINT_REQUIRED_FIELD_ORDER`, `validateComplaintForm`, `getFirstComplaintFormError`, `getComplaintFormCompletion`, `buildComplaintPreviewText`) with no cross-feature imports. The form shows a required-field completion progress bar, disables native validation (`noValidate`), and on submit sets submit-attempted state to reveal inline `role="alert"` messages (`aria-invalid` + danger border) and scroll/toast to the first failing field via `scrollToElement`; Reset clears the draft and submit state. Live `.txt` preview uses `buildComplaintPreviewText` with copy/download/save offline via `store.saveComplaintDraft`, alongside the Commonly Required Documents Checklist and the 5-group `REQUIRED_INFORMATION` checklist (17 checkbox items). The Commonly Required Documents Checklist uses `COMPLAINT_DOCUMENT_CHECKLIST` (8 groups × 3 items = 24 documents with group fields `id` `docgroup-*`/`category`/`shortLabel`/`whyItMatters` and item fields `id` `doc-*`/`title`/`detail`/`format`/`essential` — 7 Core and 17 Case-specific items) and pure helpers in `documentChecklistLogic.js` (`DOCUMENT_CHECKLIST_FILTERS` = `all`/`essential`/`remaining`, `DOCUMENT_CHECKLIST_FILTER_LABELS`, `findDocumentChecklistGroup`, `findDocumentChecklistItem`, `findDocumentChecklistMatch`, `getDocumentChecklistIds`, `getDocumentChecklistProgress`, `getDocumentChecklistGroupProgress`, `getDocumentChecklistFilterCounts`, `filterDocumentChecklistGroups`, `buildDocumentChecklistText`). Its UI provides an overall readiness pill and progress bar, per-group `x/3` counters, `All documents`/`Core only`/`Still needed` filter chips with counts, keyword search with empty-state reset, a privacy/originals callout, Copy Checklist and Save `.txt` export (`claimora-required-documents-checklist.txt`), and `guide-card-*` DOM anchors for both group cards and item rows. Both checklists persist via `store.prepChecks` and `store.togglePrepCheck`: document items use their stable `doc-*` IDs as keys (no schema change), while `REQUIRED_INFORMATION` items keep `${group.id}-${idx}` keys and `prepPercent` counts only valid `req-*` keys so document checks never inflate it.
  - `steps` (`6-Step Guidance`) — `COMPLAINT_STEPS` (6 items, IDs `step-1`..`step-6` unchanged) with `store.completedSteps` and `ActionControls`.
  - `wizard` (`Where Do I Begin?`) — `BEGINNER_PATHS` 3-question roadmap wizard.
  - Official helpline accuracy fixes accompany the guide: `OFFICIAL_HELPLINES` `help-ejagriti` now uses `https://e-jagriti.gov.in` and notes the mandatory signed notarized affidavit, and `help-rbi` notes the `RB-IOS, 2026` 90-day filing window after reply-window expiry or last bank communication. Pecuniary jurisdiction is described by consideration paid (₹50 lakh / ₹2 crore under G.S.R. 912(E)), and consumer limitation as 2 years under CPA 2019 s.69.
- **User state:** Managed in `src/hooks/useClaimoraStore.js` and persisted per user (`email` or `guest`) in IndexedDB database `claimora_db` (`users`, `userState`, `meta` stores) through `src/services/db.js`.
- **Notifications model:** `INITIAL_NOTIFICATIONS` (2 welcome/tip alerts) plus `APP_UPDATE_NOTIFICATIONS` (4 stable-ID `App Update` alerts for the document checklist, saved-draft history upgrade, legal-awareness FAQs, and educational articles), each with `type`, `view`, and optional `targetId` for safe navigation. `normalizeState` seeds only updates not yet listed in persisted `seenAppUpdates`, so existing users receive new app updates once without re-adding dismissed/cleared alerts. `toggleSaveItem` and `saveComplaintDraft` create `Saved Info`/`Saved Draft` notifications via pure `utils/notificationLogic.js` builders, and `NotificationsView` supports All/Unread/Saved Records/App Updates/Other filters, actionable buttons, Mark All Read, Clear All, and per-item `removeNotification`.
- **Authentication:** Local-only credential store in `users` using PBKDF2-SHA256 (120,000 iterations, 32-hex salt) from `src/utils/authUtils.js`. Legacy SHA-256 hashes upgrade transparently on successful login. This is prototype-grade local auth, not a server account system.
- **Styling:** Plain CSS variables and component classes in `src/styles/theme.css`, toggled by `data-theme` (`light`/`dark`). Palette is navy (`#0B1F3D` / `#133A6B`), white (`#FFFFFF`), and light blue (`#7CC2FF` / `#E3EFFE` / `#E6F3FF`), with a navy sidebar in both modes. Use `var(--primary-text)` for navy/blue text and icons on surfaces, `var(--on-primary)` for text on solid `--primary` buttons, and keep semantic `--success`/`--danger`/`--warning` tokens for status badges. Guide cards reuse `.rights-intro-card`, `.rights-simple-box`, `.rights-card-highlight`, `.duty-ignore-box`, `.draft-preview`, and `.rights-help-strip` plus small `.guide-*` layout helpers. Do not introduce Tailwind or Material UI without an explicit decision.

## 5. Testing conventions

- Unit tests use Node's built-in test runner (`node:test` + `node:assert/strict`), ESM `.mjs` files colocated next to the module under test in `src/utils/`, plus pure non-DOM tests `src/app/navigation.test.mjs` (navigation config), `src/features/rights/rightsLogic.test.mjs` (citizen rights dataset, filters, tab target logic, and search indexing), `src/features/rights/citizenResponsibilities.test.mjs` (citizen responsibilities dataset, group counts, filters, deep-link routing, and search indexing), `src/features/guidance/guidanceLogic.test.mjs` (guide datasets, lookup/target helpers, progress calculation, and search indexing), `src/features/categories/categoryLogic.test.mjs` (category dataset core-first order and official URL allowlist, featured lookup, group counts/labels, group+keyword filters, and enriched category search indexing), `src/features/guidance/complaintFormLogic.test.mjs` (complaint form field order, required/whitespace/max-length validation matching store clamps, first-error DOM target, completion percentages, and preview text fallbacks), `src/features/guidance/documentChecklistLogic.test.mjs` (document checklist 8-group/24-item dataset integrity, progress filtering of non-document keys, essential/remaining/keyword filters, filter counts and lookups, `docgroup-*`/`doc-*` target and history resolution, search indexing under `Required Document`, and checklist text export), and `src/features/saved/savedDraftsLogic.test.mjs` (saved draft search across all fields, date sorting with invalid-date fallback, combined filter/sort, full-record detail fields, and safe text export), plus `src/features/faq/faqLogic.test.mjs` (FAQ dataset integrity, topic lists/counts, plain search text, and topic+keyword filters), `src/features/articles/articlesLogic.test.mjs` (educational article dataset integrity, category counts, search text, category+keyword filters, lookup, and safe `.txt` export), and `src/utils/notificationLogic.test.mjs` (app-update seed integrity, notification filters/counts/actions, and saved-record notification builders) — 64 tests total.
- Run all tests from the project root with `npm.cmd test` (alias for `node --test`, which auto-discovers `*.test.mjs` and skips `node_modules/`).
- Keep `utils/` and `data/` pure so tests run in Node without a browser, IndexedDB, or DOM. Feature `*Logic.js` modules (such as `rightsLogic.js`, `guidanceLogic.js`, `categoryLogic.js`, `complaintFormLogic.js`, and `documentChecklistLogic.js`) stay pure and take data arrays as parameters so tests can call them directly in Node. For future store tests, inject/mock the `services/db.js` boundary rather than modifying production exports.

## 6. Non-destructive build and packaging conventions

- Normal production web build: `npm.cmd run build` writes `dist/`.
- Verification build that preserves existing `dist/`:
  `npm.cmd run build -- --outDir <fresh-temp-dir> --emptyOutDir=false`
- `android/` is generated and maintained through Capacitor (`npx cap sync android` copies `dist/` into the native wrapper and updates plugins). Do not commit `android/local.properties` or Gradle build outputs. Use `JAVA_HOME` and `ANDROID_HOME` session variables documented in `AGENTS.md` before Gradle builds.

## 7. Repository boundaries

The canonical repository is this inner `Source-Code` repository (`origin` = `Claimora.git`). The parent `Common-Template-main` wrapper is a separate Git repository with its own index and template scripts. Never run Claimora `git add` or `/commit` from the parent wrapper.
