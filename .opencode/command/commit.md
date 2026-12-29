---
description: Commit staged Claimora changes with progression CHANGELOG workflow and push to Claimora origin
---

Run the Claimora two-commit progression workflow in this repository (`Source-Code`).

Optional user input (`$ARGUMENTS`): if non-empty, treat it only as a suggested commit message; still confirm the message with the user and wait for their reply before committing.

Follow these steps exactly. Never force-push. Never delete existing files as part of committing. Never run the bundled keylogger or expose raw keystrokes.

### 1. Verify repository and staged files

Run `git rev-parse --show-toplevel` and `git remote get-url origin`.
- The top level must be this `Source-Code` repository and `origin` must point to `Claimora.git` (`https://github.com/jesima25bscit/Claimora.git`).
- If `git rev-parse --show-toplevel` resolves to the parent `Common-Template-main` outer repository, STOP and tell the user to run OpenCode from `Source-Code`. Do not stage or commit outer files.

Run `git diff --cached --name-only` and `git status --short`.
- If no files are staged, STOP and ask the user to stage files with `git add <path>` first. Do not stage on your own unless the user's current explicit instruction tells you which files to stage.
- Refuse to commit `android/local.properties`, `.env*`, keystores, `google-services.json`, `node_modules/`, `dist/`, raw `*.log` files, or other secrets. Report any that are staged and ask before unstaging them.
- Confirm `CHANGELOG.md` is not part of the primary staged set (`git reset HEAD -- CHANGELOG.md` only if it is staged).

### 2. Resolve previous hashes and inspect changes

1. Before committing anything, check `git log -1 --format=%s` and `git rev-parse --short=7 HEAD`.
   - If `HEAD` is a `docs(changelog):` commit (or changed only `CHANGELOG.md`), set `<old_primary>` to `HEAD~1` short 7 (`git rev-parse --short=7 HEAD~1`) and `<old_changelog>` to `HEAD` short 7.
   - Otherwise set `<old_primary>` to current `HEAD` short 7 and leave `<old_changelog>` empty.
2. Inspect `git diff --cached --stat` and `git diff --cached` to understand the change.

### 3. Ask for commit message and wait

List the staged files briefly and ask: "What commit message would you like to use for this commit?"
Include a suggested conventional commit message based on the diff. WAIT for the user's reply. Do not commit before receiving their message or explicit acceptance of the suggestion.

### 4. Create primary commit

1. Commit only the staged files with the user's confirmed message: `git commit -m "<user_commit_message>"`.
2. Capture `NEW_HASH` (`git rev-parse --short=7 HEAD`) and current IST timestamp `YYYY-MM-DD HH:MM:SS IST` (UTC+05:30). PowerShell example:
   `[DateTimeOffset]::UtcNow.ToOffset([TimeSpan]::FromHours(5.5)).ToString('yyyy-MM-dd HH:mm:ss') + ' IST'`.

### 5. Prepend entry to inner CHANGELOG.md

Edit `CHANGELOG.md` in THIS directory directly with file tools (do not depend on Python, which may not be installed). Insert immediately below the first `---` divider under `# Changelog`, before previous entries:

```markdown
## [<NEW_HASH>] - <YYYY-MM-DD HH:MM:SS IST>

- **Progression**: `<old_primary>` --> `<old_changelog>` --> `<NEW_HASH>`
- **Old Commit Hash**: `<old_primary>` (changelog commit: `<old_changelog>`)
- **New Commit Hash**: `<NEW_HASH>`
- **Timestamp (IST)**: `<YYYY-MM-DD HH:MM:SS IST>`
- **Commit Message**: `<user_commit_message>`

### Progression Summary
<3 to 4 plain-English lines summarizing the committed changes>

### Keylogger Report
<3 to 4 truthful, non-sensitive lines comparing any available local log with this commit>

---
```

- Omit `` --> `<old_changelog>` `` from Progression and omit `(changelog commit: ...)` when `<old_changelog>` is empty.
- For the Keylogger Report, look for `.log` files first in `setup/keylogger/Windows/logs` inside this repo, then in `../setup/keylogger/Windows/logs` (the outer container on this machine). Pick the newest `.log` by last-write time.
- Never print or paste raw log contents. Analyze locally by stripping `[Window: ...]` headers and control tags such as `[SHIFT]`, replacing `_` with spaces, applying `[BACKSPACE]` locally, and reporting only aggregate facts: filename, size/date, window app categories (such as VS Code or browser), whether relevant non-sensitive project keywords appear, and whether the log predates this commit.
- If no `.log` exists or the folder is absent, state plainly in 3-4 lines that no local keylogger log was available and do not imply the edits were recorded. Never fabricate log coverage.

### 6. Create separate changelog commit

```powershell
git add -- CHANGELOG.md
git diff --cached --name-only
git commit -m "docs(changelog): record progression for <NEW_HASH>"
```

Verify only `CHANGELOG.md` is staged before committing.

### 7. Push and verify

```powershell
git push -u origin HEAD
git status --short --branch
git ls-remote origin refs/heads/main
```

Do not use `--force`. If push is rejected because the remote moved, fetch and inspect before proposing a non-destructive merge; never force-push and never pull with rebase over uncommitted changes.
Report the primary hash, changelog hash, push result, remote match, and the added `CHANGELOG.md` heading to the user.
