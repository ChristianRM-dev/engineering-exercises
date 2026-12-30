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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Narrow unknown values to users with a finite numeric ID and nonempty string name.
- [ ] Reject arrays, null, blank names and string IDs.

## Hints

1. Try null and arrays before testing the happy path.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/typescript/02-guard/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- What can go wrong if a type predicate lies?
- How would you report every invalid field?
