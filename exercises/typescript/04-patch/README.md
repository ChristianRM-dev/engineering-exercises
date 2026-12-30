# Product update contracts

## Overview

Inventory edits must preserve identity.

## Metadata

- Category — typescript
- ID — typescript-04
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Use Pick for summaries, Omit and Partial for editable fields and Record for lookup.

## Requirements

- Use Pick for summaries, Omit and Partial for editable fields and Record for lookup.
- Patch stock immutably and return only ID and name in summaries.

## Expected Behavior

Patch stock immutably and return only ID and name in summaries.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use Pick for summaries, Omit and Partial for editable fields and Record for lookup.
- [ ] Patch stock immutably and return only ID and name in summaries.

## Hints

1. Distinguish a missing field from an explicit undefined value.

## Playground

From the repository root run `npm start` and select typescript-04. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 04-patch` for the solution tests.

## Follow-up Interview Questions

- What does exactOptionalPropertyTypes change?
- How would you reject extra fields at runtime?
