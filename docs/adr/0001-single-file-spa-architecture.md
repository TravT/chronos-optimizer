# 1. Single-File SPA Architecture for Portability

*   **Status**: Accepted
*   **Date**: 2026-07-13

## Context

The Chronos Schedule Optimizer was conceived as a highly portable, zero-install tool for personal calendar modeling. The user needs to access the scheduler across different devices (desktop computers and mobile phones/Android/Outlook). Setting up a complex Node/React build system would require server deployments or local setups, which increases friction and makes double-clicking to run locally impossible.

## Decision

We will design and maintain the system as a single, self-contained HTML file (`Schedule_Optimizer.html`) containing:
*   HTML5 structures
*   CSS styling and theming (embedded in a style tag)
*   Application state and logic (embedded in a script tag)

All assets must be loaded via base64 data URIs or standard web system fonts to guarantee offline capability.

## Consequences

### Positive
*   **Instant Startup**: Can be opened immediately by double-clicking in any browser on Windows, macOS, Linux, or Android.
*   **No Dependencies**: Zero `npm install` steps for the user.
*   **Portability**: Saving and exporting schedule data is stored locally in standard JSON/CSMO files.

### Negative
*   **File Size**: The self-contained script and CSS makes the single file large and harder to maintain if modularity is needed.
*   **Testing Complexity**: Testing the browser DOM environment in Node requires mock environments (like `test_dom.js`).
