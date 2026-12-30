# Claimora Development Guide

## Repository boundaries (read first)

- This directory (`Source-Code`) is the standalone **Claimora** Git repository. Its `origin` must be `https://github.com/jesima25bscit/Claimora.git`, branch `main`.
- The parent directory (`..`) is a **different** Git repository (`Common-Template-main`) with an embedded `.git` here and thousands of tracked `node_modules` files in its index. Its `PROMPT.md` and `setup/` scripts assume Flutter and target the wrong remote.
- Run OpenCode, npm, tests, and Git commits for Claimora from **this directory**, never from the parent outer repository.
- Before staging or committing, verify `git rev-parse --show-toplevel` is this `Source-Code` folder and `git remote get-url origin` points to `Claimora.git`.
- Never run `git add -A` or `git add .` in the parent outer repository. Stage explicit paths inside this repository.

## Standing rules

- Do not delete existing project files unless the user explicitly asks. Prefer incremental edits and new files; ask before overwriting an existing file when preservation matters.
- Never commit secrets or local configuration: `android/local.properties`, `.env*`, `*.jks`, `*.keystore`, `google-services.json`, raw keylogger logs, or credentials.
- Never commit `node_modules/`, `dist/`, build folders, or `*.log` files. Never force-push.
- Never fabricate test results, screenshots, APK sizes, or keylogger reports. Omit raw keystrokes, passwords, tokens, and personal text from changelog entries.
- Never start or build the bundled keylogger as part of app development or committing.

## Product summary

- **Domain:** Claimora — consumer legal awareness and complaint readiness.
- **Problem:** People often do not know where to begin when learning about consumer rights or preparing a complaint; legal terminology and procedures are hard to navigate.
- **Solution:** A structured awareness resource combining definitions, consumer rights and responsibilities, laws, and step-by-step complaint preparation guidance in one place.
- **Outcome:** Users can find complaint-preparation resources in one place, make informed decisions, and retain a record of their choices and learning.

## Actual stack (not Flutter)

Claimora is **React 19 + Vite 6 + Capacitor 9** in JavaScript/JSX. Do not scaffold `lib/`, `pubspec.yaml`, or Dart code.

| Area | Location / behavior |
|---|---|
| Entry | `index.html` -> `src/main.jsx` -> `src/app/App.jsx` |
| UI and routing | Custom view state (`activeView`) + `history.pushState`/`popstate` in `src/app/App.jsx`; no React Router |
| Navigation config | `src/app/navigation.js` (`NAV_ITEMS` 14 sidebar items including `articles`, `SIMPLE_NAV_ITEMS` 5-item simple nav — Home, Legal Rights, Complaints, Guidance, Profile; `MOBILE_BOTTOM_NAV` reuses `SIMPLE_NAV_ITEMS`) |
| Theme | Navy (`#0B1F3D` / `#133A6B`), white, and light-blue palette in `src/styles/theme.css` (CSS variables + `--primary-text`/`--on-primary` tokens), navy sidebar in both modes, light/dark via `data-theme`; no Material UI or Tailwind |
| Feature screens | `src/features/<domain>/` — 14 folders (`auth`, `dashboard` (`DashboardView.jsx` also shows 4 featured Complaint Categories cards deep-linking to `categories`), `categories` (`CategoriesView.jsx` shows 4 core category cards — Consumer, Cybercrime, Public Services, Workplace — plus group filter chips, keyword search, and rich playbook cards for all 8 categories with official filing links; pure helpers in `categoryLogic.js` with `categoryLogic.test.mjs`), `rights` (`RightsView.jsx` has 4 tabs: Basic Citizen Rights default plain-language tab, Citizen Responsibilities, Consumer Rights, Consumer Duties; pure helpers in `rightsLogic.js` with `rightsLogic.test.mjs` and `citizenResponsibilities.test.mjs`), `guidance` (`GuidanceView.jsx` has 4 tabs: `guide` How to Prepare a Complaint default walkthrough, `prep` Complaint Form & Prep — 4 required fields Name, Category, Subject, Description (HTML `name` attributes `name`/`category`/`subject`/`description`, store keys `complainantName`/`category`/`subject`/`issueSummary`) plus optional details, required-field progress bar, inline validation + first-error scroll/toast, and live `.txt` preview/copy/download/save offline via `saveComplaintDraft`, plus Commonly Required Documents Checklist — 24 documents in 8 groups (`COMPLAINT_DOCUMENT_CHECKLIST`) with Core/Case-specific tags, All/Core only/Still needed filters, keyword search, Copy/.txt export, deep-linking to `docgroup-*` and `doc-*` targets, and offline checkboxes in `store.prepChecks` via `store.togglePrepCheck` (separate from the 5-group/17-item `REQUIRED_INFORMATION` checklist; progress counts only each list's own keys), `steps` 6-Step Guidance, `wizard` Where Do I Begin?; pure helpers in `guidanceLogic.js`, `complaintFormLogic.js`, and `documentChecklistLogic.js` with `guidanceLogic.test.mjs`, `complaintFormLogic.test.mjs`, and `documentChecklistLogic.test.mjs`), `documents`, `definitions`, `laws` (exports `LawsView` and `DecisionsView`), `saved` (`SavedHistoryView.jsx` tabs Saved Drafts, Saved Legal Info, Learning History; Saved Drafts supports keyword search across all fields, Newest/Oldest date sorting, expandable full 9-field record preview, Copy .txt, Open in Form, and Delete with pure helpers in `savedDraftsLogic.js` + `savedDraftsLogic.test.mjs`), `notifications` (`NotificationsView.jsx` with All/Unread/Saved Records/App Updates/Other filter chips, actionable Saved Draft/Saved Info/App Update buttons, Mark All Read, Clear All, and per-item Dismiss; pure helpers in `utils/notificationLogic.js` + `notificationLogic.test.mjs`), `articles` (`ArticlesView.jsx` with 6 beginner legal-awareness articles, category chips, keyword search, bookmark/Mark Learned, Copy/Save .txt; pure helpers in `articlesLogic.js` + `articlesLogic.test.mjs`), `faq` (`FaqView.jsx` with 18 legal-awareness FAQs, topic chips, counts, expand/collapse all, search and clear-filters empty state; pure helpers in `faqLogic.js` + `faqLogic.test.mjs`), `support`, `search`) |
| Shared UI | `src/components/common/ActionControls.jsx` (bookmark / mark-learned controls) and `ClaimoraLogo.jsx` (inline SVG shield-and-scales logo + wordmark); favicon at `public/favicon.svg` |
| Architecture doc | `docs/ARCHITECTURE.md` (layer responsibilities, dependency rules, how to add a feature) |
| State | Single hook `src/hooks/useClaimoraStore.js` (no Redux/Context store) |
| Persistence | IndexedDB `claimora_db` v1 (`users`, `userState`, `meta`) in `src/services/db.js`, per-user key (email or `guest`), one-time migration from legacy localStorage keys |
| Auth | Local-only `src/utils/authUtils.js`: PBKDF2-SHA256 (120,000 iterations, random salt), legacy SHA-256/FNV verification with upgrade on login |
| Data | `src/data/legalData.js` (24 exports including `EDUCATIONAL_ARTICLES` (6 beginner legal-awareness articles) and `APP_UPDATE_NOTIFICATIONS` (4 important app updates); India-oriented with global help; 12 plain-language citizen rights (`CITIZEN_RIGHTS`), 12 plain-language citizen responsibilities (`CITIZEN_RESPONSIBILITIES`), 6 consumer rights, 8 `COMPLAINT_CATEGORIES` (core 4 `cat-consumer`/`cat-cybercrime`/`cat-public`/`cat-workplace` first; enriched with `group`, `inSimpleWords`, `examples`, `timeLimit`, `whereToFile` official links/helplines, and `recommendedRouteId` into `COMPLAINT_ROUTES`), 6 `COMPLAINT_STEPS`, 5 `REQUIRED_INFORMATION` groups (17 checklist items), 8 `COMPLAINT_DOCUMENT_CHECKLIST` groups (24 commonly required documents across Identity, Bills/Payments, Listing/Damage, Warranty/Repair, Communication/Notice, Official Filings, Financial Loss, and Workplace; each item has stable `id` `doc-*`, `title`, `detail`, `format`, and `essential` Core vs Case-specific flag), 36 definitions across 11 categories, 4 laws, 3 decision guides, 5 document templates, 18 FAQs (10 plain legal-awareness FAQs added across Legal Basics, Consumer Rights, Complaint Process, Using Claimora; each tagged with `topic`), 6 helplines, plus `COMPLAINT_ROUTES` (4), `COMPLAINT_PREPARATION_GUIDE` (7), `COMPLAINT_LETTER_PARTS` (8), and `COMPLAINT_LETTER_TEMPLATE` (string)) |
| Search | `src/utils/searchIndex.js` builds a 151-entry corpus across 13 types (includes plain-language citizen-right, citizen-responsibility, enriched complaint-category, complaint-guide, FAQ topic, and educational-article fields; `Complaint Step` type has 17 entries, `Required Document` has 13 group entries — 5 `REQUIRED_INFORMATION` + 8 `COMPLAINT_DOCUMENT_CHECKLIST` groups, `Complaint Category` has 8 entries); trimmed, case-insensitive substring match |
| Responsive layout | `src/styles/theme.css` covers desktop (>1024px fixed sidebar), phones and tablets (≤1024px off-canvas sidebar drawer with backdrop, hamburger button, and 5-item bottom nav), plus ≤768px single-column grids, 16px form/input font to prevent mobile zoom, horizontally scrollable `.tab-row`, safe-area insets, ≤420px compact controls, and landscape short-height tweaks; `index.html` uses `viewport-fit=cover` |
| Android | Capacitor `appId`/`applicationId` `com.claimora.app`, `appName` Claimora, `webDir` `dist`, minSdk 26, compile/target 37, `versionName` `1.1.0`, `versionCode` 2 |

## Commands (PowerShell, from this directory)

Use `npm.cmd` in PowerShell so execution policy does not block npm shims.

```powershell
npm.cmd install
npm.cmd run dev
node --test
```

- Dev server: `http://localhost:8080` (`vite --port 8080`). Preview: `npm.cmd run preview`.
- `node --test` (alias `npm.cmd test`) discovers `*.test.mjs` files under `src/` and excludes `node_modules/` — 68 unit tests currently.
- Do **not** run `npm.cmd ci` or `npm.cmd run build` when existing `node_modules/` or `dist/` contents must be preserved (`npm ci` replaces `node_modules`; Vite cleans `dist` by default).
- Non-destructive verification build to a brand-new temp directory (leaves existing `dist/` untouched):

```powershell
$verifyDir = Join-Path $env:TEMP ("claimora-verify-" + [guid]::NewGuid().ToString("N"))
npm.cmd run build -- --outDir $verifyDir --emptyOutDir=false
```

## Android toolchain on this machine

- `java`, `adb`, and `ANDROID_HOME` are not on the system `PATH`, and `local.properties` already exists in `android/` (git-ignored).
- Installed locally: Android Studio JBR JDK 21.0.8 at `C:\Program Files\Android\Android Studio\jbr` and SDK at `C:\Users\jesim\AppData\Local\Android\Sdk` (`android-36`, `android-37.0`, build-tools 35/36, `platform-tools\adb.exe`).
- Set environment variables for the current PowerShell session only when doing Android builds:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
$env:ANDROID_HOME = 'C:\Users\jesim\AppData\Local\Android\Sdk'
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:Path"
```

- `npx.cmd cap sync android` and `gradlew.bat` write generated files under `dist/` and `android/`; ask before running them when existing build outputs must be preserved.
- Release builds currently use debug signing and `android:allowBackup="true"`; do not distribute release builds until signing and backup policy are reviewed.

## Known scope and defects

See `docs/IMPLEMENTATION_PLAN.md` for full details. Remaining items:
- No backend complaint submission, PDF generation, evidence file upload, or OS push notifications (export is `.txt`/clipboard; notifications are in-app).
- Local auth/data is prototype-grade (plaintext IndexedDB, no encryption at rest, weak non-WebCrypto fallbacks, `allowBackup="true"`).
- Unchecked `h.altNumber` interpolation in `src/utils/searchIndex.js`. (The 10 malformed `GuidanceView.jsx` `className` attributes and the `LawsAndDecisionsView.jsx` replacement character are fixed.)
- `package.json` version `1.0.0` vs Android `1.1.0` (version alignment intentionally left for M1).

## Commit workflow (`/commit`)

- `.opencode/command/commit.md` defines `/commit` for **this** repository. OpenCode loads project config once, so quit and restart OpenCode from this directory after config changes.
- Two commits per checkpoint, then push to `origin`:
  1. Ask the user for the commit message and wait for their reply.
  2. Commit only the staged files (never stage on your own unless the user explicitly instructed it).
  3. Prepend an entry to this repo's `CHANGELOG.md` with a 3-4 line Progression Summary and a truthful, non-sensitive 3-4 line Keylogger Report.
  4. Commit `CHANGELOG.md` separately as `docs(changelog): record progression for <new_commit_hash>`.
  5. Push with `git push -u origin HEAD` and verify `origin/main`.
