# Habit Tracker

A habit calendar is more informative than a single daily checkbox when it retains previous completions. This application combines local task toggles with a seven-day consistency report.

[![Tests](https://github.com/Ykpern/habit-tracker/actions/workflows/tests.yml/badge.svg)](https://github.com/Ykpern/habit-tracker/actions/workflows/tests.yml)

## Run the application

**Runtime:** Node.js 22 and a modern browser; no npm installation required.

```sh
git clone https://github.com/Ykpern/habit-tracker.git
cd habit-tracker
node preview_server.js 8000
```

Open <http://127.0.0.1:8000>, use the application controls and select **Generate report** in the reporting panel. For a direct terminal run of the sample:

```sh
node -e "const {analyze}=require('./habit_report.js'); console.log(JSON.stringify(analyze(require('./examples/scenario.json')),null,2))"
```

## Three consecutive completed dates

The example marks Read complete on January 1, 2 and 3. It returns a three-day longest streak and three completions in the trailing seven days, listing the preceding four dates as missed.

- Core weekly completion data: `3` (`weeklyCompletion`)
- Per-habit streak and seven-day details: `[{"name": "Read", "longestStreak": 3, "completedLast7": 3, "missedLast7": ["2025-12-28", "2025-12-29", "2025-12-30", "2025-12-31"]}]` (`engineeringAnalysis.habits`)

Input from [`examples/scenario.json`](examples/scenario.json):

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

`date` is an ISO date, `habits` contains names and a date-to-boolean `days` object.

## Try it yourself

Mark several successive dates and leave a one-day gap; compare streak and weekly completion.

## Calendar days rather than elapsed hours

The habit records module stores completion flags keyed by ISO date and updates progress. The report summarizes the selected week. The calendar analysis sorts successful dates, computes consecutive-day longest streaks and lists missed days in the trailing seven-day calendar.

Use date-keyed flags so toggling a day changes its completion rather than creating another event. Consecutive date calculation is distinct from counts over a selected window.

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

## Implementation entry points

- [`habit_records.js`](habit_records.js) — Toggle local completion records. Code: `add`, `toggle`, `progress`, `initialize`.
- [`habit_report.js`](habit_report.js) — Consistency history and export (scenario orchestration). Code: `dateKey`, `daysBefore`, `baseAnalyze`, `analyze`.
- [`consistency_calendar.js`](consistency_calendar.js) — Calculate streaks and missing days. Code: `inspect`.

## Report snapshots

Generate another report after editing a scenario. [`report_history.js`](report_history.js) compares changed, added and removed fields, including numeric deltas. Ten in-memory snapshots maximum; reload clears them. [`preview_server.js`](preview_server.js) serves [`index.html`](index.html), [`style.css`](style.css) and `GET /api/health`.

## What this prototype does not provide

Data stays in browser storage, no reminders or multi-device accounts. The selected date defines the reference window.

Further work: Add streak calculations, accessible charts and export/restore.

## Automated checks

Commands in [GitHub Actions](.github/workflows/tests.yml):

```sh
node test_habit_records.js
node test_habit_report.js
node test_ui.js
node test_consistency_calendar.js
node test_preview_server.js
node test_report_history.js
```

[`test_consistency_calendar.js`](test_consistency_calendar.js) checks the sample invariants, including:

```javascript
assert.equal(result.habits[0].longestStreak,3);
assert.equal(result.habits[0].completedLast7,3);
```

Core checks: Completion toggling, separate date history and progress counts.
