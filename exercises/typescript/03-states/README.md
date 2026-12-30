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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Model loading, ready and failed states as an exhaustive discriminated union.
- [ ] Print Loading, the row count or the error message. A ready state requires rows.

## Hints

1. List fields that make sense in exactly one UI state.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/typescript/03-states/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you model stale data during refresh?
- What should fail when a fourth state is introduced?
