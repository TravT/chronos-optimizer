# 2. Migrate to React + Vite + TypeScript Build System

*   **Status**: Accepted
*   **Date**: 2026-07-13

## Context

Initially, the project was designed as a single-file SPA (`Schedule_Optimizer.html`) to maximize offline portability. However, as the scope has grown to include yearly analytics, multi-week tracking, themes, and robust exports, a single 2,600-line file has become difficult to maintain, test, and expand. The user also intends to host the application on their own server in the future.

## Decision

We will migrate the codebase to a modern web application stack:
*   **Framework**: React (for component-driven design and UI reactivity)
*   **Build Tool**: Vite (for rapid dev-server compilation and clean asset building)
*   **Language**: TypeScript (for strong type-safety on calendar data structures)
*   **Styling**: Vanilla CSS (using standard CSS stylesheets/CSS modules to match our aesthetic requirements)
*   **Testing**: Vitest + React Testing Library (to support proper TDD loop verification of UI behaviors)

## Consequences

### Positive
*   **Modularity**: Code can be split into clean, reusable component files (e.g., `Header`, `Sidebar`, `CalendarGrid`, `TickerBar`).
*   **Robust Testing**: Full integration-style UI tests can be written using React Testing Library, eliminating fragile DOM mocks.
*   **Deployment Options**: Can be built as static assets for simple hosting on any server (GitHub Pages, Vercel, Netlify, or custom servers).
*   **Scalability**: Easier to integrate calendar sync features or local database storage.

### Negative
*   **Build Step Required**: Running the project locally now requires `npm run dev` instead of simply double-clicking the file.
