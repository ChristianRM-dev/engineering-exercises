# Select a task

## Overview

A reusable row reports the selected task to its parent.

## Metadata

- Category — angular
- ID — angular-06
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Challenge

Pass Review down as a required input and handle a typed selection event.

## Requirements

- Pass Review down as a required input and handle a typed selection event.
- Clicking Review updates the parent selection from None to Review.

## Expected Behavior

Clicking Review updates the parent selection from None to Review.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Pass Review down as a required input and handle a typed selection event.
- [ ] Clicking Review updates the parent selection from None to Review.

## Hints

1. Identify which component owns the selected value.

## Playground

From the repository root run `npm start` and select angular-06. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 06-components` for the solution tests.

## Follow-up Interview Questions

- When is two-way binding appropriate here?
- How would you reuse the row in a read-only list?
