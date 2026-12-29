# Claimora — Source Code

**Claimora** is a user-friendly, responsive Consumer Legal Awareness & Complaint Readiness web application built with React + Vite.

## Problem Description & Solution

**Problem:** People often do not know where to begin when learning about consumer rights or preparing a complaint. Legal terminology and procedures can be confusing and difficult to navigate.

**Solution:** Claimora provides a structured consumer legal awareness resource that brings together important definitions, consumer rights and responsibilities, and step-by-step complaint preparation guidance in one accessible platform.

## Application Outcome/Use

Users can find everything needed for complaint preparation in one place, make informed decisions, and keep a record of their choices and learning progress.

## Project Structure

Claimora follows a modular, feature-first React architecture:

```text
Source-Code/
├── docs/                     # Architecture and implementation roadmap
├── src/
│   ├── app/                  # App shell (App.jsx) and navigation config (navigation.js)
│   ├── components/common/    # Reusable UI controls shared across features
│   ├── features/             # Domain feature modules (auth, dashboard, laws, rights, ...)
│   ├── hooks/                # Shared state hook (useClaimoraStore.js)
│   ├── services/             # Infrastructure services (IndexedDB in db.js)
│   ├── data/                 # Legal content and static datasets (legalData.js)
│   ├── utils/                # Pure helpers and colocated unit tests (*.test.mjs)
│   └── styles/               # Global theme and design tokens (theme.css)
├── android/                  # Capacitor Android native project
├── capacitor.config.json     # Capacitor app configuration (com.claimora.app)
└── vite.config.js            # Vite build configuration
```

## Run Locally

From this project root (`Source-Code` when inside the outer template, or the repository root when cloned directly):

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:8080` in your browser.

## Build & Test

```powershell
npm.cmd test
npm.cmd run build
```

`npm.cmd test` runs all unit tests with the Node built-in test runner. `npm.cmd run build` writes the production bundle to `dist/`. To verify without touching an existing `dist/` folder, build to a fresh temporary `--outDir` with `--emptyOutDir=false` (see `AGENTS.md`).

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — folder responsibilities, dependency rules, and data flow.
- [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) — audit findings, roadmap, and milestones.
- [`AGENTS.md`](AGENTS.md) — developer rules, Android toolchain paths, and commit workflow.
