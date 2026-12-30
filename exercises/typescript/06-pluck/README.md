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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Use keyof and indexed access to infer the result element type from a valid column.
- [ ] Extracting IDs preserves order and duplicates. Empty input yields an empty array.

## Hints

1. Hover over a literal key and then a variable typed as string.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/typescript/06-pluck/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you support optional columns?
- How could you preserve a tuple’s length?
