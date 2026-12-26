# Habit Tracker

Manage daily habits with per-date completion history and daily progress. Works locally in the browser.

## Run

Open index.html directly or run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Test

```sh
node test_habit_records.js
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
| habit_records.js | Core implementation and application entry point |
| index.html / style.css | Responsive interface |
| test_habit_records.js | Automated functional checks |
| .github/workflows/tests.yml | GitHub Actions workflow |

## Test coverage

Completion toggling, separate date history and progress counts.

The test suite runs locally without third-party dependencies or production credentials. Continuous integration executes the same project-level test command.

## Engineering trade-offs and next steps

This repository is a self-contained implementation prototype. For a larger or production deployment: Add streak calculations, accessible charts and export/restore.

## Advanced reporting dashboard

Calculate completion ratios, active streaks, longest streaks and a weekly per-habit timeline using the selected calendar date.

The additional report panel reads the application's current local state, processes it through an independent data analysis module, and offers an explicit JSON export. No external network requests are required by this feature.

Run both test suites:

    node test_habit_records.js
    node test_habit_report.js

The advanced logic lives in habit_report.js, the reproducible input in examples/scenario.json, and the independent verification in test_habit_report.js.

The browser-side reporting events can additionally be verified with node test_ui.js. This test exercises the report generation and export controls through a minimal DOM adapter; real browser/device compatibility still requires manual testing.

## Domain-specific architecture

**Calendar-based consistency, longest streaks and missed days.** The independent `consistency_calendar.js` analysis runs on the browser's current state and on the sample fixture, with results included under `engineeringAnalysis` in the reporting panel. No external services or dependencies are needed.

| Module | Responsibility |
|---|---|
| `habit_records.js` | Domain model and interactive application |
| `habit_report.js` | JSON reporting and export orchestration |
| `consistency_calendar.js` | Calendar-based consistency, longest streaks and missed days |
| `test_habit_records.js`, `test_habit_report.js` | Core and report checks |
| `test_consistency_calendar.js` | Domain behavior, integration and input immutability |
| `test_ui.js` | Browser report-controller verification |

Run the new analysis suite with `node test_consistency_calendar.js`. The report panel exercises the same function directly in the browser.

## Local preview and report comparisons

Run `node preview_server.js 8000` and open http://127.0.0.1:8000. The loopback preview server serves an explicit asset allowlist and a health endpoint; it does not expose the repository directory. Report generation also maintains an in-memory, bounded history in `report_history.js`. Generate two reports to inspect added, removed and changed fields, including numerical deltas. The history is discarded on reload. `test_preview_server.js` exercises real HTTP requests and `test_report_history.js` verifies snapshot and diff behavior.
