# Project a table column

## Overview

A grid exports one column at a time.

## Metadata

- Category — typescript
- ID — typescript-06
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Use keyof and indexed access to infer the result element type from a valid column.

## Requirements

- Use keyof and indexed access to infer the result element type from a valid column.
- Extracting IDs preserves order and duplicates. Empty input yields an empty array.

## Expected Behavior

Extracting IDs preserves order and duplicates. Empty input yields an empty array.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use keyof and indexed access to infer the result element type from a valid column.
- [ ] Extracting IDs preserves order and duplicates. Empty input yields an empty array.

## Hints

1. Hover over a literal key and then a variable typed as string.

## Playground

From the repository root run `npm start` and select typescript-06. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 06-pluck` for the solution tests.

## Follow-up Interview Questions

- How would you support optional columns?
- How could you preserve a tuple’s length?
