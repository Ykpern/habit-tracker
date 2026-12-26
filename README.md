# Habit Tracker

[![Tests](https://github.com/Ykpern/habit-tracker/actions/workflows/tests.yml/badge.svg)](https://github.com/Ykpern/habit-tracker/actions/workflows/tests.yml)

A habit calendar is more informative than a single daily checkbox when it retains previous completions. This application combines local task toggles with a seven-day consistency report.

## How it works

The habit records module stores completion flags keyed by ISO date and updates progress. The report summarizes the selected week. The calendar analysis sorts successful dates, computes consecutive-day longest streaks and lists missed days in the trailing seven-day calendar.

### Calendar streak and missing-day analysis

The calendar report sorts completed dates and measures runs of consecutive days; a separate seven-day calendar identifies missed dates.

```mermaid
flowchart TD
    A["Habit date flags and selected day"] --> B["Select completed dates up to reference day"]
    B --> C["Sort dates"]
    C --> D{"Consecutive with previous completed day?"}
    D -->|Yes| E["Increment streak"]
    D -->|No| F["Start new streak"]
    E --> G["Update longest streak"]
    F --> G
    G --> H{"Completed dates remain?"}
    H -->|Yes| D
    H -->|No| I["Retain longest streak"]
    A --> J["Build trailing seven-day calendar"]
    J --> K["Count completed dates and list missed days"]
    I --> L["Habit consistency report"]
    K --> L
```

## Getting started

**Requirements:** Node.js 22 and a modern browser. The repository has no third-party package installation step.

```sh
git clone https://github.com/Ykpern/habit-tracker.git
cd habit-tracker
```

Start the local preview server:

```sh
node preview_server.js 8000
```

Visit <http://127.0.0.1:8000>. Use the application controls or sample data as appropriate, select **Generate report** in the reporting panel and export the report as JSON. Generate a second report to inspect field-level changes.

The reporting function can also run directly against the fixture without a browser:

```sh
node -e "const {analyze}=require('./habit_report.js'); console.log(JSON.stringify(analyze(require('./examples/scenario.json')),null,2))"
```

## Input and sample results

`date` is an ISO date, `habits` contains names and a date-to-boolean `days` object.

| Field | Shape in the fixture |
| --- | --- |
| `date` | string |
| `habits` | array (1 item; object) |

The shipped input in `examples/scenario.json` is reproduced below.

```json
{
  "date": "2026-01-03",
  "habits": [
    {
      "name": "Read",
      "days": {
        "2026-01-01": true,
        "2026-01-02": true,
        "2026-01-03": true
      }
    }
  ]
}
```

### What to look for in the report

The values below come from an actual local run of the shipped fixture. Arrays and long objects are summarized where necessary; the full command output contains every field. Timings, random IDs or platform-dependent measurements can vary.

| Result field | Meaning | Sample result |
| --- | --- | --- |
| `weeklyCompletion` | Core weekly completion data | `3` |
| `engineeringAnalysis.habits` | Per-habit streak and seven-day details | `[{"name": "Read", "longestStreak": 3, "completedLast7": 3, "missedLast7": ["2025-12-28", "2025-12-29", "2025-12-30", "2025-12-31"]}]` |

The `engineeringAnalysis` section comes from `consistency_calendar.js`. It uses the assumptions described in the implementation notes above.

### Experiment

Mark several successive dates and leave a one-day gap; compare streak and weekly completion.

## Repository map

| File or directory | Responsibility |
| --- | --- |
| [`habit_records.js`](habit_records.js) | Toggle local completion records. |
| [`habit_report.js`](habit_report.js) | Parse the current scenario and assemble the primary and independent reports. |
| [`consistency_calendar.js`](consistency_calendar.js) | Calculate streaks and missing days. |
| [`examples/scenario.json`](examples/scenario.json) | Reproducible input used by the report and tests. |
| `index.html` / `style.css` | Browser interface and responsive styling. |
| `report_history.js` | Bounded in-memory report snapshots and field-level diff. |
| `preview_server.js` | Loopback preview with a static asset allowlist and health endpoint. |
| `test_*` | Standalone core tests plus scenario, analysis and integration verification. |
| `.github/workflows/tests.yml` | CI commands for the repository. |

## Preview and report history

The preview server binds to loopback and serves a fixed set of application files. `GET /api/health` provides a simple local health response. The application runs in the browser, where the reporter keeps a bounded history of up to ten snapshots in memory and computes added, removed or changed fields (including numeric deltas). The history is discarded on page reload.

## Tests

Core checks: Completion toggling, separate date history and progress counts.

The scenario and `consistency_calendar.js` tests check sample-specific behavior, the merged report and preservation of the input. The report-controller test uses a minimal DOM adapter, while the preview-server test makes real loopback HTTP requests. Report-history tests verify snapshots and field differences.

A regression check from [`test_consistency_calendar.js`](test_consistency_calendar.js) pins the following sample expectations (excerpt):

```javascript
assert.equal(result.habits[0].longestStreak,3);
assert.equal(result.habits[0].completedLast7,3);
```

Run the same standalone test scripts configured in GitHub Actions:

```sh
node test_habit_records.js
node test_habit_report.js
node test_ui.js
node test_consistency_calendar.js
node test_preview_server.js
node test_report_history.js
```

## Scope and trade-offs

Data stays in browser storage, no reminders or multi-device accounts. The selected date defines the reference window.

A natural next step would be to add streak calculations, accessible charts and export/restore.
