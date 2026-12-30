# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [5a6811f] - 2026-12-30 07:48:33 IST

- **Progression**: `216c1fb` --> `d44f188` --> `5a6811f`
- **Old Commit Hash**: `216c1fb` (changelog commit: `d44f188`)
- **New Commit Hash**: `5a6811f`
- **Timestamp (IST)**: `2026-12-30 07:48:33 IST`
- **Commit Message**: `style(responsive): adapt layout for phones, tablets, and desktop`

### Progression Summary
Moves the fixed sidebar into an off-canvas drawer at 1024px and below with a transform slide, backdrop, hamburger trigger, close button, and visible five-item bottom nav so Android phones and tablets get full app navigation without squeezing content beside a 272px rail.
Adds 768px single-column grid overrides, 16px inputs and search fields to prevent mobile browser zoom, horizontally scrollable tab rows, wrapped action bars, compact cards, and safe-area-aware page and toast padding for notched devices.
Adds 420px compact controls, short landscape height adjustments, overflow-x clipping, break-word wrapping for long text and draft previews, and consolidated simple-nav grid breakpoints (5 desktop, 4 at 1280px, 3 at 1024px, 2 at 600px).
Adds four colocated CSS responsive regression tests in src/styles/theme.css.test.mjs and syncs AGENTS.md; verified with 68/68 passing unit tests and a non-destructive temp-directory Vite build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.80 days (about 211.2 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this responsive layout work or commit activity; raw keystrokes and private window titles are omitted.

---

## [216c1fb] - 2026-12-30 07:39:49 IST

- **Progression**: `47c5a88` --> `ef9f726` --> `216c1fb`
- **Old Commit Hash**: `47c5a88` (changelog commit: `ef9f726`)
- **New Commit Hash**: `216c1fb`
- **Timestamp (IST)**: `2026-12-30 07:39:49 IST`
- **Commit Message**: `feat(notifications): alert on saved records and app updates`

### Progression Summary
Adds 4 stable-ID App Update notifications in legalData.js covering the document checklist, saved-draft history upgrade, legal-awareness FAQs, and educational articles, with one-time seeding via seenAppUpdates so existing users receive them once without re-adding cleared alerts.
Upgrades saved-record alerts so Saved Info and Saved Draft notifications include view/targetId navigation metadata built by pure notificationLogic helpers alongside notification filters, counts, and safe action mapping.
Upgrades NotificationsView with All/Unread/Saved Records/App Updates/Other filter chips, actionable View Saved Drafts/View Saved Item/See What Is New buttons, Mark All Read, Clear All, and per-item Dismiss via a new store action, with no IndexedDB schema change.
Syncs AGENTS.md, docs/ARCHITECTURE.md, and docs/IMPLEMENTATION_PLAN.md; verified with 64/64 passing unit tests and a non-destructive temp-directory Vite build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.79 days (about 211.0 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this notifications work or commit activity; raw keystrokes and private window titles are omitted.

---

## [47c5a88] - 2026-12-30 07:33:26 IST

- **Progression**: `a9c9428` --> `4df29af` --> `47c5a88`
- **Old Commit Hash**: `a9c9428` (changelog commit: `4df29af`)
- **New Commit Hash**: `47c5a88`
- **Timestamp (IST)**: `2026-12-30 07:33:26 IST`
- **Commit Message**: `feat(learn): add legal-awareness FAQs and educational articles`

### Progression Summary
Expands FAQ_ITEMS from 8 to 18 with 10 plain-language legal-awareness answers tagged across Legal Basics, Consumer Rights, Complaint Process, and Using Claimora, and upgrades FaqView with topic chips, counts, expand/collapse all, keyword search, and clear-filters empty state backed by pure faqLogic helpers.
Adds EDUCATIONAL_ARTICLES with 6 beginner guides (law basics, consumer rights, proof, escalation ladder, agreements/warranties, and digital safety) and a new articles sidebar view with category chips, search, bookmarks/mark-learned, Copy/Save .txt, and article-* deep links backed by pure articlesLogic helpers.
Indexes FAQ topics and full article text in searchIndex (151-entry corpus across 13 types) and adds an articles chip to DashboardView More sections while keeping SIMPLE_NAV_ITEMS and MOBILE_BOTTOM_NAV unchanged at 5.
Syncs AGENTS.md, docs/ARCHITECTURE.md, and docs/IMPLEMENTATION_PLAN.md; verified with 59/59 passing unit tests and a non-destructive temp-directory Vite build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.79 days (about 210.9 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this FAQ/articles work or commit activity; raw keystrokes and private window titles are omitted.

---

## [a9c9428] - 2026-12-30 07:17:45 IST

- **Progression**: `ed07ba3` --> `dafb620` --> `a9c9428`
- **Old Commit Hash**: `ed07ba3` (changelog commit: `dafb620`)
- **New Commit Hash**: `a9c9428`
- **Timestamp (IST)**: `2026-12-30 07:17:45 IST`
- **Commit Message**: `feat(history): add saved draft search, date sorting, and record preview`

### Progression Summary
Upgrades the Saved Drafts tab in SavedHistoryView with keyword search across all nine stored complaint fields, a result-count pill, clear-search empty state, and Newest first/Oldest first date sorting by savedAt with invalid timestamps placed last.
Adds an expandable View Full Record preview showing every saved field with safe placeholders and the full save timestamp, plus a Copy .txt export action, while keeping Saved Legal Info, Learning History, and the 13-item navigation unchanged.
Introduces pure savedDraftsLogic helpers (filtering, date sorting, detail fields, safe text export) with 5 new unit tests, leaving the savedDrafts store shape, IndexedDB schema, and existing Open in Form/Delete flows untouched.
Syncs AGENTS.md, docs/ARCHITECTURE.md, and docs/IMPLEMENTATION_PLAN.md; verified with 49/49 passing unit tests and a non-destructive temp-directory Vite build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.78 days (about 210.7 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this saved-draft history work or commit activity; raw keystrokes and private window titles are omitted.

---

## [ed07ba3] - 2026-12-29 23:48:20 IST

- **Progression**: `857bc7a` --> `185977e` --> `ed07ba3`
- **Old Commit Hash**: `857bc7a` (changelog commit: `185977e`)
- **New Commit Hash**: `ed07ba3`
- **Timestamp (IST)**: `2026-12-29 23:48:20 IST`
- **Commit Message**: `feat(guidance): add commonly required documents checklist`

### Progression Summary
Adds a Commonly Required Documents Checklist in the Guidance prep tab with 24 commonly required documents across 8 categories (identity, bills/orders/payments, product/listing/damage evidence, warranty/service, communications/legal notice, helpline/police/forum filings, banking/financial, and workplace records), each tagged Core or Case-specific with tips and format hints.
Provides overall and per-group progress bars, All/Core only/Still needed filter chips with counts, keyword search, Copy Checklist and Save .txt export, and offline persistence in prepChecks via togglePrepCheck using stable doc-* IDs while keeping REQUIRED_INFORMATION progress scoped to its own req-* keys.
Adds pure documentChecklistLogic helpers with 6 new unit tests, wires docgroup-* and doc-* deep links and history labels to prep (resetting checklist filter/search to reveal the target), and indexes the 8 groups in searchIndex under Required Document for a 135-entry corpus across 12 types.
Updates categoryLogic search count test and syncs AGENTS.md, docs/ARCHITECTURE.md, and docs/IMPLEMENTATION_PLAN.md; verified with 44/44 passing unit tests and a non-destructive temp-directory Vite build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.47 days (about 203.2 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this document checklist work or commit activity; raw keystrokes and private window titles are omitted.

---

## [857bc7a] - 2026-12-29 23:35:59 IST

- **Progression**: `06b4555` --> `9664125` --> `857bc7a`
- **Old Commit Hash**: `06b4555` (changelog commit: `9664125`)
- **New Commit Hash**: `857bc7a`
- **Timestamp (IST)**: `2026-12-29 23:35:59 IST`
- **Commit Message**: `feat(guidance): add complaint preparation form fields and validation`

### Progression Summary
Builds out the Complaint Preparation Form in the Guidance prep tab with four required fields — Name, Category (from COMPLAINT_CATEGORIES), Subject, and Description — labeled explicitly with HTML name attributes name, category, subject, and description while keeping existing draft store keys so saved drafts reload cleanly.
Adds grouped optional details, a required-field completion progress bar, inline role="alert" validation with first-error scroll and toast on submit, and live .txt preview with copy, download, and offline draft saving via saveComplaintDraft.
Introduces pure complaintFormLogic helpers (length limits matching store clamps, field validation, first-error DOM target, completion calculation, and preview text) with no cross-feature imports, plus 6 new unit tests.
Syncs AGENTS.md, docs/ARCHITECTURE.md, and docs/IMPLEMENTATION_PLAN.md and verifies with 38/38 passing unit tests and a non-destructive temp-directory Vite build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.46 days (about 203.0 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this complaint preparation form work or commit activity; raw keystrokes and private window titles are omitted.

---

## [06b4555] - 2026-12-29 23:26:38 IST

- **Progression**: `d1001fe` --> `3c51fe2` --> `06b4555`
- **Old Commit Hash**: `d1001fe` (changelog commit: `3c51fe2`)
- **New Commit Hash**: `06b4555`
- **Timestamp (IST)**: `2026-12-29 23:26:38 IST`
- **Commit Message**: `feat(complaints): add preparation guide and complaint categories`

### Progression Summary
Adds a step-by-step How to Prepare a Complaint guide tab (default in GuidanceView) with 4 escalation routes, a 7-step walkthrough, an 8-part complaint letter anatomy, and a copyable letter template, backed by pure guidanceLogic helpers and unit tests.
Reorders and enriches COMPLAINT_CATEGORIES (still 8 items, legacy IDs and names preserved) with Consumer, Cybercrime, Public Services, and Workplace first, adding group labels, plain-language summaries, examples, time limits, verified official filing channels, and recommended guide routes, rendered in CategoriesView with 4 featured cards, group filters, keyword search, and deep-linked playbooks plus 4 featured category cards on Home.
Wires deep links for guidance targets (guide/prep/steps/wizard tabs, step-*, req-*, guide-step-*, route-*) and category cat-* IDs, indexes the new guide and category fields in searchIndex (127-entry corpus across 12 types), and adds .guide-* styles plus callout class pairing fixes.
Updates AGENTS.md, docs/ARCHITECTURE.md, and docs/IMPLEMENTATION_PLAN.md; verified with 32/32 passing unit tests (including 5 new categoryLogic tests) and a non-destructive temp-directory Vite production build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.45 days (about 202.8 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this complaint-guide and complaint-categories work or commit activity; raw keystrokes and private window titles are omitted.

---

## [d1001fe] - 2026-12-29 23:09:15 IST

- **Progression**: `285f8ff` --> `58e8b8e` --> `d1001fe`
- **Old Commit Hash**: `285f8ff` (changelog commit: `58e8b8e`)
- **New Commit Hash**: `d1001fe`
- **Timestamp (IST)**: `2026-12-29 23:09:15 IST`
- **Commit Message**: `fix(helplines): correct e-Jagriti URL and official filing instructions`

### Progression Summary
Corrects the official e-Jagriti consumer e-filing portal URL in OFFICIAL_HELPLINES from `https://ejagriti.gov.in` to `https://e-jagriti.gov.in`.
Updates e-Jagriti preparation guidance to state that a signed notarized affidavit is mandatory and to reference prescribed memo of parties/synopsis formats and numbered evidence annexures.
Updates RBI Integrated Ombudsman (CMS) preparation guidance to include the RBI Integrated Ombudsman Scheme, 2026 filing window of 90 days from reply-window expiry or the last bank communication, whichever is later.
Scoped strictly to `src/data/legalData.js` (`OFFICIAL_HELPLINES` entries `help-rbi` and `help-ejagriti`); uncommitted complaint-guide helper and test files remain outside this commit.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.44 days (about 202.5 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this helpline URL/guidance update or commit activity; raw keystrokes and private window titles are omitted.

---

## [285f8ff] - 2026-12-29 22:59:43 IST

- **Progression**: `b78845b` --> `e2b7c61` --> `285f8ff`
- **Old Commit Hash**: `b78845b` (changelog commit: `e2b7c61`)
- **New Commit Hash**: `285f8ff`
- **Timestamp (IST)**: `2026-12-29 22:59:43 IST`
- **Commit Message**: `feat(rights): add plain-language Citizen Responsibilities section`

### Progression Summary
Adds a plain-language Citizen Legal Responsibilities section as a new Citizen Responsibilities tab inside RightsView alongside Basic Citizen Rights (default), Consumer Rights, and Consumer Duties (label updated for the existing responsibilities tab, ID unchanged).
Expands CITIZEN_RESPONSIBILITIES from 3 to 12 entries with legacy IDs and base fields preserved, grouped into 5 topics covering Article 51A duties, road safety, POCSO reporting, taxes, anti-bribery, child education, environment, and digital integrity, each with inSimpleWords, legalBasis, appliesTo, keyPoints, consequenceIfIgnored, and a voting clarification under Section 62 of the Representation of the People Act, 1951.
Wires deep-link resolution for citizen/consumer item IDs and rights tab IDs from search, saved items, history, cross-links, and a Home Citizen Responsibilities chip, indexes the new fields in searchIndex (116-entry corpus across 12 types), and syncs AGENTS.md and docs.
Verified with 21/21 passing unit tests (including 5 new citizenResponsibilities tests) and a non-destructive temp-directory Vite production build leaving tracked dist/ untouched.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.43 days (about 202.4 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for non-sensitive project keywords and zero credential or token keyword hits.
The log therefore does not record this Citizen Responsibilities work or commit activity; raw keystrokes and private window titles are omitted.

---

## [b78845b] - 2026-12-29 22:47:19 IST

- **Progression**: `42f9161` --> `06e4615` --> `b78845b`
- **Old Commit Hash**: `42f9161` (changelog commit: `06e4615`)
- **New Commit Hash**: `b78845b`
- **Timestamp (IST)**: `2026-12-29 22:47:19 IST`
- **Commit Message**: `feat(definitions): add 24 plain-language legal terms with examples`

### Progression Summary
Expands LEGAL_DEFINITIONS in src/data/legalData.js from 12 to 36 entries, keeping all 12 existing entries and IDs unchanged in a pure +288-line data addition.
Adds 24 important everyday legal terms covering consumer law, contracts, court procedure and remedies, criminal and police concepts, and property/family terms across three new categories (Court & Remedies, Criminal & Police, Property & Family).
Each new entry includes a plain-language definition, a concrete real-life example, a why-it-matters note, and an alsoKnownAs keyword string, with statute-accurate references (BNSS Sections 173 and 174, BNS First Schedule, and the Consumer Protection Act, 2019).
Committed as a data-only checkpoint verified with 16/16 passing unit tests; alsoKnownAs search indexing, glossary filter polish, definition deep-link wiring, and dedicated definition tests remain for the next iteration.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37:15 IST), roughly 8.42 days (about 202 hours) before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero hits for project terms (claimora, definitions, legaldata, citizen) and zero credential or token keyword hits.
The log therefore does not record this legal definitions work or commit activity; raw keystrokes and private window titles are omitted.

---

## [42f9161] - 2026-12-29 22:40:48 IST

- **Progression**: `8c63910` --> `aec162c` --> `42f9161`
- **Old Commit Hash**: `8c63910` (changelog commit: `aec162c`)
- **New Commit Hash**: `42f9161`
- **Timestamp (IST)**: `2026-12-29 22:40:48 IST`
- **Commit Message**: `feat(rights): add plain-language citizen rights section`

### Progression Summary
Expands CITIZEN_RIGHTS from 4 to 12 basic citizen rights in simple language, preserving the original 4 IDs and base fields while adding plain-word explanations, daily-life points, legal basis, who is protected, and verified official help channels.
Redesigns RightsView to open on Basic Citizen Rights by default with an intro banner, keyword search, topic filter chips with counts, and clean cards, while keeping Consumer Rights, Legal Responsibilities, Save, and Mark Learned intact.
Adds deep-link focus for citizen rights from global search, saved items, and history (plus Dashboard recent activity passing item IDs) and indexes plain-language rights fields in search.
Adds rightsLogic.js pure filter helpers and rightsLogic.test.mjs unit tests plus theme.css styles and doc updates; verified with 16/16 passing unit tests and a clean temp-dir production build.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37 IST), roughly 8.4 days before this commit and predating it.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, 0 browser, and 3 other application headers).
Aggregate keyword checks after local backspace reconstruction found zero references to claimora, rights, citizen, arrest, speech, education, equality, or fundamental.
The log therefore does not record this legal rights work or commit activity; raw keystrokes and private window titles are omitted.

---

## [8c63910] - 2026-12-29 22:30:27 IST

- **Progression**: `2fc7bc5` --> `d8f9ea9` --> `8c63910`
- **Old Commit Hash**: `2fc7bc5` (changelog commit: `d8f9ea9`)
- **New Commit Hash**: `8c63910`
- **Timestamp (IST)**: `2026-12-29 22:30:27 IST`
- **Commit Message**: `feat(ui): add home logo welcome hero and simple navigation`

### Progression Summary
Adds a custom SVG shield-and-scales ClaimoraLogo component and public/favicon.svg favicon, displayed on the Home hero, sidebar, loading screen, and auth card.
Redesigns the default Home view with a welcome message, personalized greeting, and hero action buttons while keeping priority reminders and progress/history cards.
Introduces a five-item simple navigation (Home, Legal Rights, Complaints, Guidance, Profile) with a quick-jump bar and menu cards on Home plus matching mobile bottom tabs, plus extra Home chips for remaining sections.
Adds navigation configuration tests and updates AGENTS.md and docs; verified with 12/12 passing unit tests and a clean temp-dir production build.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37 IST), roughly 8.4 days before this commit.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, and 3 other application headers).
Aggregate keyword checks found zero references to claimora, home, logo, navigation, welcome, profile, or dashboard.
The log therefore predates and does not record this home and navigation work or commit activity; raw keystrokes and private window text are omitted.

---

## [2fc7bc5] - 2026-12-29 22:21:09 IST

- **Progression**: `90585b0` --> `4dc4c55` --> `2fc7bc5`
- **Old Commit Hash**: `90585b0` (changelog commit: `4dc4c55`)
- **New Commit Hash**: `2fc7bc5`
- **Timestamp (IST)**: `2026-12-29 22:21:09 IST`
- **Commit Message**: `style: apply navy, white, and light blue legal theme`

### Progression Summary
Redesigns src/styles/theme.css around a navy, white, and light-blue palette in both light and dark modes, with a navy sidebar in both modes and accessible --primary-text/--on-primary tokens.
Replaces amber and gold accents with light blue across buttons, badges, bookmarks, progress bar, hero banner, toast icon, and the index.html theme-color meta tag.
Fixes the 10 malformed className attributes in GuidanceView.jsx, the replacement-character separator in LawsAndDecisionsView.jsx, and inline primary text/icon colors in views and App.jsx.
Updates AGENTS.md, docs/ARCHITECTURE.md, and docs/IMPLEMENTATION_PLAN.md to document the theme and resolved items; verified with 9/9 unit tests, a clean temp-dir build, and WCAG AA contrast checks.

### Keylogger Report
Newest local log is 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37 IST), roughly 8.4 days before this commit.
It holds 91 backspace markers and 8 window headers (3 VS Code, 2 OpenCode, and 3 other application headers).
Aggregate keyword checks found zero references to claimora, theme, navy, light blue, styles, GuidanceView, CSS, or legal theme.
The log therefore predates and does not record this theme work or commit activity; raw keystrokes and private window text are omitted.

---

## [90585b0] - 2026-12-29 22:11:38 IST

- **Progression**: `0aeabee` --> `d361ecd` --> `90585b0`
- **Old Commit Hash**: `0aeabee` (changelog commit: `d361ecd`)
- **New Commit Hash**: `90585b0`
- **Timestamp (IST)**: `2026-12-29 22:11:38 IST`
- **Commit Message**: `chore: restructure project and add tooling`

### Progression Summary
Reorganizes the React app into a feature-first structure across src/app, src/features, src/components/common, and src/services while preserving every existing module.
Extracts navigation configuration, updates relative imports, and adds architecture and implementation plan docs under docs/.
Adds auth and search edge-case unit tests plus an npm test script, and expands .gitignore for secrets and build outputs.
Adds AGENTS.md, OpenCode project config, and a repository-safe /commit command for Claimora.

### Keylogger Report
Newest log remains 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37), predating today's commit.
Its window headers cover VS Code and OpenCode and it contains 91 backspace markers.
Keyword checks found no references to Claimora, structure, features, refactor, git, or commit commands.
The log therefore does not record this restructuring or commit activity; raw keystrokes and private text are omitted.

---

## [0aeabee] - 2026-12-29 21:55:58 IST

- **Progression**: `348bfdf` --> `411e4de` --> `0aeabee`
- **Old Commit Hash**: `348bfdf` (changelog commit: `411e4de`)
- **New Commit Hash**: `0aeabee`
- **Timestamp (IST)**: `2026-12-29 21:55:58 IST`
- **Commit Message**: `docs(readme): add application outcome`

### Progression Summary
Adds an Application Outcome/Use section to README.md.
Explains that users can find complaint preparation resources in one place.
Highlights informed decision-making and retaining a record of choices and learning.
Documentation-only update; no application code was changed.

### Keylogger Report
Newest log remains 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37), predating today's commit.
Its window headers show VS Code and OpenCode activity, with 91 backspace markers reconstructed locally.
Reconstructed text has no matches for README, outcome, decisions, learning, complaint, or Git commands.
The log therefore does not directly capture this README edit; raw keystrokes and private text are omitted.

---

## [348bfdf] - 2026-12-29 21:53:26 IST

- **Progression**: `15749f9` --> `34b4b35` --> `348bfdf`
- **Old Commit Hash**: `15749f9` (changelog commit: `34b4b35`)
- **New Commit Hash**: `348bfdf`
- **Timestamp (IST)**: `2026-12-29 21:53:26 IST`
- **Commit Message**: `docs(readme): add problem and solution`

### Progression Summary
Adds a Problem Description & Solution section to README.md.
Explains that users may not know where to start with consumer rights and complaint preparation.
Summarizes Claimora as one structured resource for definitions, rights, responsibilities, and guidance.
Documentation-only update; no application code was changed.

### Keylogger Report
Newest log remains 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37), predating today's commit.
Its window headers show VS Code and OpenCode activity, with 91 backspace markers reconstructed locally.
Reconstructed text has no matches for README, Claimora, problem, solution, complaint, rights, or Git commands.
The log therefore does not directly capture this README edit; raw keystrokes and private text are omitted.

---

## [15749f9] - 2026-12-29 21:50:56 IST

- **Progression**: `4284039` --> `15749f9`
- **Old Commit Hash**: `4284039`
- **New Commit Hash**: `15749f9`
- **Timestamp (IST)**: `2026-12-29 21:50:56 IST`
- **Commit Message**: `feat(app): add Claimora source and update app metadata`

### Progression Summary
Adds .gitignore rules for node_modules/, dist/, *.log, and android/local.properties.
Adds the Claimora comment to index.html and updates tracked Android Studio misc.xml metadata.
Builds on merged history 4284039, preserving local upload 8d09dee and GitHub commits 0cdd6a0 and b490e55 (including Claimora-1.1.0.apk).
Keeps the full Claimora README without conflict markers; all 3 tests and the Vite production build passed.

### Keylogger Report
Newest log 2026-12-21__12-11-33.log (2,138 bytes, last written 2026-12-21 12:37) predates today's 2026-12-29 commit.
Its window headers show VS Code and OpenCode activity, and 91 backspace markers were reconstructed locally.
The reconstructed text contains no matches for git, commit, Claimora, README, index.html, or .gitignore.
It therefore does not directly corroborate this commit; raw keystrokes and private text are intentionally omitted.

---
