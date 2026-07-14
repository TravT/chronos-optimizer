# Issue 2: State Model, LocalStorage & Analytics Logic

*   **Status**: Ready
*   **Type**: AFK
*   **Assigned**: Agent

## What to build

Establish TypeScript type interfaces for the calendar data, define the 52-week default schedule template, and write state management logic that auto-saves to browser `localStorage` on any schedule update. Write unit tests for the computed KPI metrics and projections.

## Acceptance criteria

- [ ] TypeScript interface definitions created for `ActivityItem`, `MeetingTime`, `Schedule`, and `KPIStats`.
- [ ] Base schedule template dataset defined (matching default 06:15 AM schedule).
- [ ] Helper function `initYearlySchedules()` populates 52 weeks of dates dynamically starting Jan 5, 2026.
- [ ] Auto-save mechanism writes the full schedule state to `localStorage` under key `chronos_schedule_data` on update.
- [ ] Computed metrics calculations (Free Time, Balance Score, Sleep Consistency, Focus-to-Leisure, active/sedentary, yearly projected hours) are covered by unit tests in Vitest.

## Blocked by

- [Issue 1](file:///c:/Users/tiago/Desktop/chronos-optimizer/docs/issues/0001-vite-project-scaffold.md)
