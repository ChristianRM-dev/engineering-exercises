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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Use Pick for summaries, Omit and Partial for editable fields and Record for lookup.
- [ ] Patch stock immutably and return only ID and name in summaries.

## Hints

1. Distinguish a missing field from an explicit undefined value.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/typescript/04-patch/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- What does exactOptionalPropertyTypes change?
- How would you reject extra fields at runtime?
