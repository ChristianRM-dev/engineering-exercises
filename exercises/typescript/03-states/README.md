# Model report states

## Overview

Reports can arrive late or fail.

## Metadata

- Category — typescript
- ID — typescript-03
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Model loading, ready and failed states as an exhaustive discriminated union.
- Print Loading, the row count or the error message. A ready state requires rows.

## Files

- [Implementation](states.ts)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- How would you model stale data during refresh?
- What should fail when a fourth state is introduced?
