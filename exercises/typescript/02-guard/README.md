# Validate user payloads

## Overview

A directory receives unknown JSON.

## Metadata

- Category — typescript
- ID — typescript-02
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Challenge

Narrow unknown values to users with a finite numeric ID and nonempty string name.

## Requirements

- Narrow unknown values to users with a finite numeric ID and nonempty string name.
- Reject arrays, null, blank names and string IDs.

## Expected Behavior

Reject arrays, null, blank names and string IDs.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Narrow unknown values to users with a finite numeric ID and nonempty string name.
- [ ] Reject arrays, null, blank names and string IDs.

## Hints

1. Try null and arrays before testing the happy path.

## Playground

From the repository root run `npm start` and select typescript-02. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 02-guard` for the solution tests.

## Follow-up Interview Questions

- What can go wrong if a type predicate lies?
- How would you report every invalid field?
