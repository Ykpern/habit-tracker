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

## Advanced reporting dashboard

Calculate completion ratios, active streaks, longest streaks and a weekly per-habit timeline using the selected calendar date.

The additional report panel reads the application's current local state, processes it through an independent data analysis module, and offers an explicit JSON export. No external network requests are required by this feature.

Run both test suites:

    node test_app.js
    node test_advanced.js

The advanced logic lives in advanced.js, the reproducible input in examples/scenario.json, and the independent verification in test_advanced.js.

The browser-side reporting events can additionally be verified with node test_ui.js. This test exercises the report generation and export controls through a minimal DOM adapter; real browser/device compatibility still requires manual testing.
