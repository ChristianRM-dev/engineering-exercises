# Generic first match

## Overview

A dashboard needs the first matching row.

## Metadata

- Category — typescript
- ID — typescript-01
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Challenge

Implement first for readonly arrays with an inferred predicate type.

## Requirements

- Implement first for readonly arrays with an inferred predicate type.
- Return the first match or undefined for empty and unmatched inputs.

## Expected Behavior

Return the first match or undefined for empty and unmatched inputs.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Implement first for readonly arrays with an inferred predicate type.
- [ ] Return the first match or undefined for empty and unmatched inputs.

## Hints

1. Check what TypeScript infers inside the predicate.

## Playground

From the repository root run `npm start` and select typescript-01. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 01-first` for the solution tests.

## Follow-up Interview Questions

- How could a narrowing predicate change the return type?
- Why accept readonly inputs?
