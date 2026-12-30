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

## Challenge

Model loading, ready and failed states as an exhaustive discriminated union.

## Requirements

- Model loading, ready and failed states as an exhaustive discriminated union.
- Print Loading, the row count or the error message. A ready state requires rows.

## Expected Behavior

Print Loading, the row count or the error message. A ready state requires rows.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Model loading, ready and failed states as an exhaustive discriminated union.
- [ ] Print Loading, the row count or the error message. A ready state requires rows.

## Hints

1. List fields that make sense in exactly one UI state.

## Playground

From the repository root run `npm start` and select typescript-03. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 03-states` for the solution tests.

## Follow-up Interview Questions

- How would you model stale data during refresh?
- What should fail when a fourth state is introduced?
