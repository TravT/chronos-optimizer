# PRD: Chronos Optimizer React Migration

## Problem Statement

The current Chronos Schedule Optimizer exists as a monolithic 2,600-line single-file HTML page. While highly portable, this structure prevents modularity, clean test isolation, TypeScript verification, and easy maintenance. Introducing new features results in regression risks due to lack of standard component boundaries. Additionally, the user wants to host the application on a personal web server.

## Solution

Migrate the application to a modular React + Vite + TypeScript web application with pure vanilla CSS styling. This migration will preserve 100% of the visual layout, themes, interactions, and exports (feature parity) while establishing solid component structures and a programmatic test framework (Vitest + React Testing Library) to ensure reliability.

## User Stories

1.  As a user, I want my weekly schedule displayed on an hourly calendar grid, so that I can clearly visualize my daily time allocations.
2.  As a user, I want to edit activity start and end times directly by clicking arrow buttons on the borders of calendar event cards, so that I can easily model schedule shifts.
3.  As a user, I want a top-positioned, infinite-scrolling marquee ticker tape that displays my active metrics (Free Time, Balance Score, Sleep Consistency) and yearly projections, so that I can monitor my stats dynamically.
4.  As a user, I want to toggle between three zoom depths (Week View grid, Month View grid with activity sparkline dots, and Year View planner), so that I can navigate my calendar across different time horizons.
5.  As a user, I want to select premium visual themes (🪐 Aero Glass, ❄️ Nord, 🐱 Catppuccin, 🐙 GitHub Dark Dimmed) from a dropdown menu, so that the application adapts to my aesthetic preferences.
6.  As a user, I want to import previously exported `.csmo` files, so that I can load my custom schedules.
7.  As a user, I want to export my schedule to `.csmo` (data backup) and `.ics` (calendar import) formats for either the current week or the full 52-week year, so that I can integrate my optimizer projections directly into Outlook, Google Calendar, or Android.
8.  As a user, I want the full year `.ics` export to inject a permanent "Chronos Analytics Dashboard" all-day event on January 1st, so that I can access my stats overview from my calendar application.
9.  As a user, I want my changes to be saved automatically in the browser, so that my schedule is persisted across reloads without manual saving.

## Implementation Decisions

### Modular Architecture
The monolithic logic will be split into isolated components:
*   `App.tsx`: Controls global state, current week index (0-51), active theme, active view mode (`week`, `month`, `year`), and handles localStorage synchronization.
*   `Header.tsx`: Renders application logo, theme selector, view selectors, file import, range export dropdown, and fullscreen button.
*   `TickerTape.tsx`: Renders the infinite CSS keyframe scrolling tape using computed schedule statistics.
*   `Sidebar.tsx`: Renders the "Daily Free Slots" list and dynamic "Optimization Insights" tips.
*   `CalendarView.tsx`: Wrapper managing zoom transitions and rendering `WeekView`, `MonthView`, or `YearView`.
*   `WeekView.tsx`: Renders the 24-hour grid, days column headers, event cards with resize controls, and free-time blocks.
*   `MonthView.tsx`: Renders the month weeks grid with colored 7-day sparkline dots representing scheduled blocks.
*   `YearView.tsx`: Renders the 12-month calendar grid block.
*   `ActivityModal.tsx`: Renders the modal dialog for adding, editing, or deleting activities.

### Styling & Theming
*   Style rules will reside in `src/index.css`.
*   Themes will be controlled by adding classes to the `body` tag (`theme-glass`, `theme-nord`, `theme-catppuccin`, `theme-github-dimmed`), mapping identical CSS variable bindings.
*   Custom themed scrollbars and ticker keyframe animation values will be defined globally.

### Data Model & State
*   TypeScript interface definitions for `Schedule`, `ActivityItem`, `MeetingTime`, and `KPIStats` to ensure type safety.
*   All state updates automatically rewrite a `chronos_schedule_data` key in browser `localStorage`.

## Testing Decisions

### Seam Testing
We will test the application at the highest possible integration seam using Vitest and React Testing Library:
*   **Integration Seam (App-Level)**: We render the `<App />` component inside JSDOM and simulate user interactions (e.g. switching view tabs, clicking next week, open/close modals).
*   **Behavioral Verification**: We will test that:
    1.  The Week Selector starts on Week 1 and changes schedules when navigating.
    2.  The Year Planner renders 12 months, and clicking a month switches the view.
    3.  A default schedule loads correctly on startup and writes to `localStorage`.

## Out of Scope
*   Server-side database sync or cloud authentication.
*   Integrating third-party OAuth flows (Google/Microsoft logins).
*   Dynamic background alarm notifications.
