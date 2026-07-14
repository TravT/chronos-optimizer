# 3. Local Browser Storage for Data Persistence

*   **Status**: Accepted
*   **Date**: 2026-07-13

## Context

With the migration to a modular React + Vite web application, we must determine how user schedules are saved. While the application is intended to be hosted on a server, deploying a full database and user management system adds complexity, hosting costs, and potential data privacy concerns.

## Decision

We will design the persistence layer as a pure client-side system:
1.  **LocalStorage Auto-Save**: Any changes made by the user to their schedule are automatically synchronized to browser `localStorage`.
2.  **CSMO Import/Export**: Users can export their full configuration to a `.csmo` file or import a previously saved schedule backup.
3.  **Static Frontend Deployments**: The application remains a pure static frontend asset bundle, meaning it can be hosted on simple static servers (e.g., Nginx, GitHub Pages, Vercel, Netlify) without a backend API or database.

## Consequences

### Positive
*   **Simple Hosting**: The built bundle consists of static HTML, CSS, and JS. It requires no database maintenance or server-side API execution.
*   **Low Latency**: Saving and loading states are instant, happening entirely in-memory and local browser storage.
*   **Privacy-Friendly**: The user's schedule data remains strictly on their device and is not transmitted to any server.

### Negative
*   **No Cross-Device Sync**: If the user opens the application on a different device or browser, their schedule will not automatically sync unless they manually import a `.csmo` file.
*   **Clear Browser Data Risk**: If the user clears their browser cache/storage, the local schedule data will be lost (reverting to the template), unless they have exported a backup.
