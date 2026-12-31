# Fix a leaking profile edit

## Overview

Editing a draft changes the live profile.

## Metadata

- Category — javascript
- ID — javascript-05
- Priority — P1
- Difficulty — Easy
- Exercise type — Debugging
- Estimated time — Quick (5–10 min)

## Review

- Fix the nested mutation while preserving unrelated references.
- Editing the city to Lima leaves the original city Quito and keeps the preferences reference.

## Files

- [Implementation](references.js)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- When would a deep clone lose useful information?
- How would you catch mutations in development?
