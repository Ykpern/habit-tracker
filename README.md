# Habit Tracker

Manage daily habits with per-date completion history and daily progress. Works locally in the browser.

## Run

Open index.html directly or run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Test

```sh
node test_app.js
```

Requires a modern browser. No dependencies, external services or account needed. Browser data may be deleted if local storage is cleared.

## Design and implementation

**Domain:** Calendar-linked tracking

Store habit records with a date-to-boolean completion map, then derive progress for the selected day.

## Data contract and behavior

Each habit has id, name and days; changing the date only changes the displayed completion status.

## Repository structure

| File | Responsibility |
|---|---|
| app.js | Core implementation and application entry point |
| index.html / style.css | Responsive interface |
| test_app.js | Automated functional checks |
| .github/workflows/tests.yml | GitHub Actions workflow |

## Test coverage

Completion toggling, separate date history and progress counts.

The test suite runs locally without third-party dependencies or production credentials. Continuous integration executes the same project-level test command.

## Engineering trade-offs and next steps

This repository is a self-contained implementation prototype. For a larger or production deployment: Add streak calculations, accessible charts and export/restore.
