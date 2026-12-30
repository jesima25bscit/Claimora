# Claimora Implementation & Continuation Plan

Prepared after a read-only audit of the complete existing project. Existing files were preserved; preparation adds new documentation, OpenCode commit wiring, and utility tests.

## 1. Goal and product definition

- **Domain:** Claimora — Consumer Legal Awareness & Complaint Readiness.
- **Problem:** People often do not know where to begin when learning about consumer rights or preparing a complaint. Legal terminology and procedures can be confusing and difficult to navigate.
- **Solution:** Claimora provides a structured consumer legal awareness resource bringing together important definitions, consumer rights and responsibilities, and step-by-step complaint preparation guidance in one accessible platform.
- **Outcome / use:** Users can find everything needed for complaint preparation in one place, make informed decisions, and keep a record of their choices and learning progress.
- **Current scope boundary:** Educational and preparation support only (not a law firm and not a filing portal). Complaint export is `.txt` or clipboard; submission to official portals happens externally.

## 2. Repository and environment audit

### Two nested Git repositories (do not mix them)

| Repository | Folder | Remote | Role for Claimora |
|---|---|---|---|
| Inner app repo | `Source-Code/` (this folder) | `https://github.com/jesima25bscit/Claimora.git` | **Canonical Claimora repository.** Branch `main`, clean at audit baseline `d361ecd`. Use for all app code, tests, and commits. |
| Outer template repo | `..` (`Common-Template-main`) | `https://github.com/jesima25bscit/Common-Template-main.git` | Template wrapper. One local commit `a65284b`, no upstream branch, 8,080 tracked files including **7,974 `node_modules` files**, Flutter-oriented `PROMPT.md`, template `CHANGELOG.md`. Do not stage or commit Claimora changes here. |

`Source-Code` is an embedded independent Git repository, not a submodule and not a gitlink in the outer index. The outer index tracks many `Source-Code/*` paths directly, which is why inner commits leave outer `git status` showing modified/untracked mirror paths. Per the non-deletion rule, this setup leaves outer files and Git history untouched and isolates all Claimora work to the inner repo.

### Toolchain status on this machine

| Tool | Status | Details |
|---|---|---|
| Node.js | PASS | `v26.15.0` |
| npm | PASS (use `npm.cmd`) | `11.21.3` |
| Git | PASS | `2.56.1.windows.2` |
| OpenCode CLI | PASS via `opencode.cmd` | `1.19.6` (`opencode` PowerShell shim blocked by script execution policy; use `opencode.cmd`) |
| JDK on `PATH` | MISSING on `PATH` | Android Studio JBR OpenJDK `21.0.8` IS installed at `C:\Program Files\Android\Android Studio\jbr` |
| Android SDK / `adb` on `PATH` | MISSING on `PATH` | SDK IS installed at `C:\Users\jesim\AppData\Local\Android\Sdk` (`android-36`, `android-37.0`, build-tools 35.0.0/36.0.0/36.1.0, `platform-tools\adb.exe`) |
| `android/local.properties` | PRESENT (git-ignored) | Never commit |
| Flutter | MISSING (not required) | App is React/Vite/Capacitor, not Flutter |
| Python / `py` | MISSING | Not required for app development; edit `CHANGELOG.md` directly |

## 3. Current application structure

The codebase is organized in a feature-first modular structure (full dependency rules and extension guide in `docs/ARCHITECTURE.md`). All pre-existing modules were preserved and moved with `git mv`; no existing file was deleted.

- `src/main.jsx` — React 19 `createRoot` + `StrictMode`, loads `styles/theme.css` and `app/App`.
- `src/app/App.jsx` — root shell: hydration/auth gate, active view switching, History API sync, global search box, toasts, badges; passes `rightsTarget` (`focusTarget`), `guidanceTarget` (`focusTarget`), and `categoryFocus` (`{ id, nonce }` with remount `key` and `initialCategoryId` for `cat-*` deep links) for deep-link navigation.
- `src/app/navigation.js` — extracted `NAV_ITEMS` (14 sidebar items including `articles`) and `MOBILE_BOTTOM_NAV` (now aliases the 5-item `SIMPLE_NAV_ITEMS`: Home, Legal Rights, Complaints, Guidance, Profile).
- `src/components/common/ActionControls.jsx` — shared bookmark / mark-learned UI controls.
- `src/features/` — 13 domain folders:
  - `auth/AuthView.jsx`, `dashboard/DashboardView.jsx` (includes a 4-card Complaint Categories section after Navigation Menu deep-linking Consumer, Cybercrime, Public Services, and Workplace to `categories`), `rights/RightsView.jsx` (4 tabs: Basic Citizen Rights default with 12 plain-language rights, Citizen Responsibilities with 12 plain-language duties across 5 groups, Consumer Rights (6), Consumer Duties (5); keyword search, group filter chips, and cross-links; pure helpers in `rights/rightsLogic.js` with `rights/rightsLogic.test.mjs` and `rights/citizenResponsibilities.test.mjs`)
  - `categories/CategoriesView.jsx` (4 featured core category cards — Consumer, Cybercrime, Public Services, Workplace — plus group filter chips and keyword search over all 8 category playbooks, rich detail card with plain-English summary, examples, 4 quadrants, time limits, official `whereToFile` links/helplines, and buttons into the matching `guidance` route or prep tab; `initialCategoryId` deep links reset filters and scroll to `#category-detail-card`; pure helpers in `categories/categoryLogic.js` with `categories/categoryLogic.test.mjs`)
  - `guidance/GuidanceView.jsx` (4 tabs: `guide` How to Prepare a Complaint default walkthrough with 4 complaint routes and escalation ladders, 7-step preparation timeline, 8-part letter anatomy, and copyable letter template; `prep` Complaint Preparation Form with 4 required core fields `Name`, `Category`, `Subject`, `Description` (HTML `name` attributes `name`/`category`/`subject`/`description`, existing `complaintDraft` keys `complainantName`/`category`/`subject`/`issueSummary` kept so IndexedDB drafts and `SavedHistoryView` reload work unchanged), optional detail fields (`sellerName`, `orderRef`, `purchaseDate`, `amount`, `remedySought`), completion progress bar, inline `role="alert"` validation + first-error scroll/toast on submit, `.txt` preview/copy/download/save offline via `saveComplaintDraft`; Commonly Required Documents Checklist (8 groups of 3 = 24 documents with Core/Case-specific tags, All/Core only/Still needed filter chips, keyword search, overall and per-group progress bars, Copy and Save `.txt` export, offline checks in `store.prepChecks` via `store.togglePrepCheck`, and deep-link support for `docgroup-*` group IDs and `doc-*` item IDs); plus 5-group/17-item `REQUIRED_INFORMATION` checklist (progress counts only `req-*` keys); `steps` 6-step guidance; `wizard` beginner wizard — pure helpers in `guidance/guidanceLogic.js`, `guidance/complaintFormLogic.js`, and `guidance/documentChecklistLogic.js` with `guidance/guidanceLogic.test.mjs`, `guidance/complaintFormLogic.test.mjs`, and `guidance/documentChecklistLogic.test.mjs`)
  - `documents/DocumentsView.jsx` (5 templates + quick-fill), `definitions/DefinitionsView.jsx` (renders all 36 definitions across 11 categories; `alsoKnownAs` matching and `def-*` deep-link UI still open)
  - `laws/LawsAndDecisionsView.jsx` (exports `LawsView` and `DecisionsView`), `saved/SavedHistoryView.jsx` (Saved Drafts tab now has keyword search across all stored fields, Newest/Oldest `savedAt` sorting with invalid dates last, expandable full 9-field record preview, Copy .txt export, and existing Open in Form/Delete; pure helpers in `saved/SavedHistoryView.jsx` sibling `saved/savedDraftsLogic.js` with `saved/savedDraftsLogic.test.mjs`; Saved Legal Info and Learning History tabs unchanged)
  - `articles/ArticlesView.jsx` (6 beginner-friendly legal-awareness articles across Legal Basics, Consumer Rights, Complaint Basics, Everyday Law; category chips with counts, keyword search, expandable sections with "In Simple Words", Key Takeaways, bookmark/Mark Learned via `ActionControls`, Copy/Save .txt, and `article-*` deep links from global search/saved/history via pure helpers in `articles/articlesLogic.js` with `articles/articlesLogic.test.mjs`)
  - `notifications/NotificationsView.jsx` (All/Unread/Saved Records/App Updates/Other filter chips with counts, actionable Save Record/App Update buttons navigating via `notificationLogic.getNotificationAction`, Mark All Read, Clear All, and per-item Dismiss; saved-record alerts now include `view`/`targetId` and one-time `APP_UPDATE_NOTIFICATIONS` seeding via `seenAppUpdates`, with pure helpers in `utils/notificationLogic.js` + `utils/notificationLogic.test.mjs`), `faq/FaqView.jsx` (18 simple legal-awareness FAQs tagged with Legal Basics, Consumer Rights, Complaint Process, Using Claimora; topic filter chips with counts, result count pill, expand/collapse all, search with clear button and empty-state reset; pure helpers in `faq/faqLogic.js` with `faq/faqLogic.test.mjs`), `support/SupportView.jsx` (helplines + official portals), `search/SearchResultsView.jsx`
- `src/hooks/useClaimoraStore.js` — single store hook for theme, session, saved items/notes, complaint drafts, learned IDs, step/checklist completion, history (cap 80, 4s dedupe), notifications (cap 40), complaint draft form.
- `src/services/db.js` — IndexedDB wrapper (`claimora_db`, stores `users`, `userState`, `meta`) plus one-time legacy localStorage migration.
- `src/data/legalData.js` — 23 content/config exports (`COMPLAINT_DOCUMENT_CHECKLIST` added: 8 groups of 3 commonly required documents = 24 items with stable `doc-*` IDs, `title`, `detail`, `format`, and `essential` flag; `CITIZEN_RIGHTS` expanded from 4 to 12 plain-language basic citizen rights and `CITIZEN_RESPONSIBILITIES` expanded from 3 to 12 plain-language citizen responsibilities with legacy IDs preserved; `LEGAL_DEFINITIONS` expanded from 12 to 36 across 11 categories; `COMPLAINT_CATEGORIES` still 8 items with original IDs/names/legacy fields preserved, reordered so `cat-consumer`, `cat-cybercrime`, `cat-public`, `cat-workplace` come first and enriched with `group`, `inSimpleWords`, `examples`, `timeLimit`, `whereToFile` (verified official URLs such as `consumerhelpline.gov.in`, `e-jagriti.gov.in`, `cybercrime.gov.in`, `pgportal.gov.in`, `rtionline.gov.in`, `www.labour.gov.in`), and `recommendedRouteId`; complaint-guide exports `COMPLAINT_ROUTES` (4), `COMPLAINT_PREPARATION_GUIDE` (7), `COMPLAINT_LETTER_PARTS` (8), and `COMPLAINT_LETTER_TEMPLATE` added; `OFFICIAL_HELPLINES` `help-ejagriti` URL corrected to `https://e-jagriti.gov.in` and `help-rbi`/`help-ejagriti` preparation notes updated; `FAQ_ITEMS` expanded from 8 to 18 with `topic` tags for simple legal-awareness browsing; `EDUCATIONAL_ARTICLES` (6 beginner articles) added).
- `src/utils/` — pure helpers (`authUtils.js`, `notificationLogic.js`, `searchIndex.js` — 151-entry corpus across 13 types) and colocated unit tests (`authUtils.test.mjs`, `searchIndex.test.mjs`, `searchIndex.edge.test.mjs`).
- `src/styles/theme.css` — custom CSS variables and component classes, light/dark themes via `data-theme`, plus `rights-*`, `duty-ignore-box`, and `guide-*` walkthrough classes.

### Data model and offline persistence

- Offline-first: all legal content ships in the JS bundle; user data persists locally in IndexedDB keyed by normalized user email or `guest`.
- Persisted state fields: `theme`, `savedItems` (with notes), `savedDrafts` (max 100), `learnedIds`, `completedSteps`, `prepChecks`, `history`, `notifications`, `seenAppUpdates` (tracks one-time seeding of `APP_UPDATE_NOTIFICATIONS` so clearing alerts does not re-add them on reload), `complaintDraft`, plus `session` in `meta`. `prepChecks` holds both `req-<groupId>-<index>` keys for the `REQUIRED_INFORMATION` checklist and stable `doc-*` item IDs for `COMPLAINT_DOCUMENT_CHECKLIST` (no IndexedDB schema change; progress helpers filter by valid keys so the two checklists never inflate each other's percentages). Walkthrough reviewed-step checkmarks are intentionally session-local UI state (no IndexedDB schema change).
- Authentication is entirely local (no server, token, rate limiting, or recovery). Password records use PBKDF2-SHA256 when WebCrypto is available; IndexedDB content itself is not encrypted at rest.

### Theme and design

Custom CSS design system in `src/styles/theme.css` with navy, white, and light-blue light/dark palettes (`data-theme`), a navy sidebar in both modes, light-blue accents in place of amber/gold, `--primary-text`/`--on-primary` contrast tokens, responsive sidebar/mobile bottom navigation, and `lucide-react` icons. Semantic success/danger/warning colors are retained for status badges. No Flutter Material theme applies.

## 4. Gaps and defects found by audit

1. **Malformed JSX styling (resolved in theme pass):** All 10 occurrences in `src/features/guidance/GuidanceView.jsx` that used `className="btn" btn-primary btn-sm` or similar bare extra attributes are now valid combined `className` strings, so button and pill styles apply again.
2. **Encoding defect (resolved in theme pass):** `src/features/laws/LawsAndDecisionsView.jsx` no longer renders a replacement character between `law.category` and `law.region`; it now uses a clean bullet separator (`•`).
3. **Search interpolation risk (open):** `src/utils/searchIndex.js` interpolates `h.altNumber` without a fallback; current 6 helplines define it, but future entries missing it would include `"undefined"` in search text. (New complaint-guide entries use `.filter(Boolean)` arrays, avoiding this pattern.)
4. **Version mismatch (open):** `package.json` is `1.0.0`, Android is `versionName "1.1.0"` / `versionCode 2`, and tracked APKs are named `Claimora-1.1.0.apk`. Bundled web assets inside `android/app/src/main/assets/public/` are stale relative to source.
5. **Script/docs mismatch (resolved in structure checkpoint):** `package.json` now has a `test` script (`node --test`) and `README.md` instructions work from the standalone repo root.
6. **Persistence/navigation gaps (partially open):** beginner wizard answers and document quick-fill inputs reset on view switch. Rights deep-links resolve (`cit-*`, `cresp-*`, `right-*`, `resp-*` item IDs and the 4 rights tab IDs from global search, saved items, history, and Home's Citizen Responsibilities chip open the matching tab and highlight the target card). Guidance deep-links now also resolve: `guide`/`prep`/`steps`/`wizard` tabs, `step-*` cards in `steps`, `req-*` checklist groups in `prep` (previously misrouted to `steps`), `docgroup-*` document checklist group cards and `doc-*` document item rows in `prep` (from search `Required Document` group entries or direct `focusTarget`, resetting document filter/search to reveal the target), and `guide-step-*`/`route-*` in `guide` all open the right tab, record item history where applicable, and highlight/scroll the target. Category deep-links (`cat-*`) resolve via `categoryFocus` (`{ id, nonce }`) from Home featured category cards, global search, saved items, and history, resetting filters and scrolling to `#category-detail-card`. Articles `article-*` deep links resolve via `articleFocus` (opening the matching article, selecting its category, highlighting, and scrolling to its card). Deep-links for `definitions` (`def-*`), `laws`, and `faq` still open at section level.
7. **Security/release posture (open):** plaintext IndexedDB, weak non-WebCrypto fallback hashes (`Math.random` salt / FNV-1a), `android:allowBackup="true"`, release `signingConfig` uses debug key, `INTERNET` permission plus external Google Fonts despite offline core.
8. **Git hygiene (partially addressed):** env, keystore, coverage, and Gradle build patterns are now in tracked `.gitignore`. Root `Claimora-1.1.0.apk` remains tracked and untouched (no file deletion).
9. **Feature boundaries and test coverage:** still no complaint submission API, PDF export, file/photo evidence attachments, push notifications, or password recovery. Unit tests now cover search, auth utilities, navigation config, citizen-rights and citizen-responsibilities dataset/filter/indexing/deep-link logic, complaint preparation guide datasets/routes/target/progress/search logic, complaint category dataset/group/filter/verified-URL/search logic, complaint form field-order/required-and-length validation/first-error/completion/preview helpers, document checklist dataset/filter/progress/deep-link/export/search helpers, and saved draft search/date-sort/full-record/text-export helpers, FAQ legal-awareness topic/count/filter/search-text helpers, educational-article dataset/category/filter/lookup/text-export helpers, and notification filter/count/action/saved-record builder helpers (64 tests); IndexedDB migration, store action, UI component tests, and CI remain open.

## 5. Milestones for continued development

Every milestone is incremental and must preserve existing user data and files unless the user explicitly approves otherwise.

| Milestone | Deliverable | Verification | Screenshot (real capture) |
|---|---|---|---|
| M1 | ~~GuidanceView className attributes~~ (done), ~~LawsAndDecisions replacement char~~ (done); remaining: safe `altNumber` fallback, align `package.json` version to `1.1.0` | `npm.cmd test`, temp-dir Vite build, review diff | `screenshots/01-dashboard.png` |
| M2 | Expand test suite: IndexedDB migration mock tests, store action tests, and optional GitHub Actions test workflow | `npm.cmd test` green, clean temp build | `screenshots/02-guidance-form.png` |
| M3 | ~~Rights deep-linking~~ (done for citizen/consumer right and duty IDs and rights tab IDs), ~~Guidance deep-linking~~ (done for `guide`/`prep`/`steps`/`wizard`, `step-*`, `req-*`, `docgroup-*`/`doc-*`, `guide-step-*`, `route-*`), ~~Article deep-linking~~ (done for `article-*`); remaining: deep-link non-category search results for definitions, laws, and FAQ (and `alsoKnownAs` matching in DefinitionsView) and persist wizard + document quick-fill state per user in store | `npm.cmd test`, manual navigation test on port 8080 | `screenshots/03-search-deep-link.png` |
| M4 | Local privacy hardening: remove weak FNV/random fallbacks for new credentials, set `allowBackup="false"`, add optional local data export/import (never auto-clear data), evaluate passphrase encryption | `npm.cmd test`, manual backup/restore check | `screenshots/04-saved-privacy.png` |
| M5 | Complaint readiness usability: print/PDF-friendly summary (browser print or approved library), persist quick-fill templates and optionally persist walkthrough reviewed steps if requested, clarify official external filing links | `npm.cmd test`, temp build, manual print preview | `screenshots/05-complaint-preview.png` |
| M6 | Android/release prep: session JDK/SDK env, `npx cap sync android`, debug APK build, real release keystore outside Git (never commit), release signing config, versioned APK/AAB report | Gradle assemble/bundle with real output, report file sizes, verify no secrets staged | `screenshots/06-android-app.png` |

### Milestone rules

- Commit through `/commit` (primary commit + separate `docs(changelog)` commit + push) only after the user approves the message.
- Capture real Chrome screenshots on `http://localhost:8080` only when new working UI states exist. Keep Claimora screenshots in `screenshots/` inside this repo; copying (never moving) selected images to the outer `assets/screenshots/` folder is optional. Never fabricate screenshots.
- Keep existing APK copies intact unless the user explicitly asks to remove one. New builds use versioned filenames (for example `Claimora-<versionName>.apk`).

## 6. Preparation and professional structure in this checkpoint

New files added:
- `AGENTS.md` — React/Vite/Capacitor developer rules, repository boundaries, commands, toolchain paths.
- `docs/ARCHITECTURE.md` — layer responsibilities, dependency rules, data flow, and extension guide.
- `docs/IMPLEMENTATION_PLAN.md` — this audit, updated structure summary, remaining gaps, and milestone plan.
- `opencode.json` + `.opencode/command/commit.md` — valid OpenCode project config and local `/commit` command targeting `Claimora.git` and inner `CHANGELOG.md`.
- `src/app/navigation.js` — extracted sidebar and mobile navigation configuration.
- `src/utils/authUtils.test.mjs` and `src/utils/searchIndex.edge.test.mjs` — PBKDF2, legacy upgrade, sanitizer/validation, and search edge-case tests.

Existing files reorganized without deletion (16 `git mv` moves):
- `src/App.jsx` -> `src/app/App.jsx` (navigation constants extracted; feature imports updated)
- `src/components/ActionControls.jsx` -> `src/components/common/ActionControls.jsx`
- 13 `src/components/*View*.jsx` screen modules -> `src/features/<domain>/` (relative imports updated; component code unchanged)
- `src/utils/db.js` -> `src/services/db.js` (`useClaimoraStore.js` import updated)

Incremental updates to existing tracked files (nothing deleted):
- `README.md` — added Project Structure and Documentation sections; fixed standalone root run instructions; documented `npm.cmd test`.
- `package.json` — added `"test": "node --test"` script only.
- `.gitignore` — kept original 4 lines and appended coverage, env, keystore, `google-services.json`, Android Gradle build, and OS ignores.
- Local-only `.git/info/exclude` also carries local secret excludes.

## 7. Open questions for the user

1. Should local-only auth remain a prototype offline profile, or should a future backend be planned for cross-device accounts?
2. Should `Claimora-1.1.0.apk` remain tracked in Git for easy download, or stay only as a GitHub Release artifact going forward (existing file left untouched either way)?
3. Do you want the outer `Common-Template-main` repository left untouched permanently (recommended), or only used to store screenshots and versioned release copies?
