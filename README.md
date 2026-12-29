# Claimora — Source Code

**Claimora** is a user-friendly, responsive Consumer Legal Awareness & Complaint Readiness web application built with React + Vite.

## Problem Description & Solution

**Problem:** People often do not know where to begin when learning about consumer rights or preparing a complaint. Legal terminology and procedures can be confusing and difficult to navigate.

**Solution:** Claimora provides a structured consumer legal awareness resource that brings together important definitions, consumer rights and responsibilities, and step-by-step complaint preparation guidance in one accessible platform.

## Application Outcome/Use

Users can find everything needed for complaint preparation in one place, make informed decisions, and keep a record of their choices and learning progress.

## Run Locally

```powershell
cd Source-Code
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:8080` in your browser.

## Build & Test

```powershell
npm.cmd run build
node --test src/utils/searchIndex.test.mjs
```
