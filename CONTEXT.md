# Chronos Optimizer Domain Glossary

This document defines the canonical vocabulary and domain rules for the Chronos Schedule Optimizer.

## Core Entities

### Schedule
A weekly template containing multiple scheduled activities. The system maps 52 independent weekly schedules across a calendar year, initialized from a base template.

### Activity
A named slot representing a designated block of time in a user's life (e.g., Work, Sleep, Gym, Focus Time, Winding Down). Each activity specifies its background color and a collection of meeting times.

### Meeting Time
The specific time range (start/end hours and minutes) and day-of-week recurrence bindings for a given activity.

### Free Slot
An unallocated interval of time in the week where no activity is scheduled.
*   **Deep Block**: A contiguous free slot lasting two hours or more.

## KPIs & Metrics

### Balance Score
A calculated rating out of 100 assessing the overall health, sleep sufficiency, gym commitment, and productivity blocks of the current week.

### Focus-to-Leisure Ratio
The ratio of focused productivity hours (Focus Time) relative to relaxation/socialization blocks (Winding Down).

### Prep/Commute Overhead
The percentage of active work time spent preparing, traveling, or commuting.

### Sleep Consistency Index
A calculated stability rating based on the alignment of sleep start and end times across weekdays.

### Active-to-Sedentary Ratio
The ratio of active movement hours (Gym, commutes) relative to desk bound hours (Work, Sleep).

### Yearly Projections
Mathematical projections of cumulative hours spent on Gym, Sleep, Focus Time, and Free Time over a full 52-week period based on the current week's allocations.

## Interface Elements

### Marquee Ticker Tape
The horizontal scrolling news ticker below the header that displays active weekly KPIs and yearly projections.

### Zoom Navigation
The fluid interface transition between three camera depths:
1.  **Week View**: Hourly detail grid.
2.  **Month View**: Sparkline daily activity dot grid preview.
3.  **Year View**: 3x4 yearly months preview.
