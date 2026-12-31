# Normalize stock items

## Overview

An inventory list gets duplicate IDs during updates.

## Metadata

- Category — ngrx
- ID — ngrx-04
- Priority — P1
- Difficulty — Hard
- Exercise type — Implementation
- Estimated time — Advanced (30–45 min)

## Review

- Use NgRx Entity to normalize stock and expose all rows through a selector.
- Saving A twice updates its name without duplication. Delete A leaves no rows.

## Files

- [Implementation](entities.ts)
- [Tests](exercise.spec.ts)
- [Template](entities.html)
- [Styles](entities.css)

## Follow-up Interview Questions

- When should an update ignore a missing entity?
- How would you maintain a sorted view?
