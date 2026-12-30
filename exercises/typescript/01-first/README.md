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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Implement first for readonly arrays with an inferred predicate type.
- [ ] Return the first match or undefined for empty and unmatched inputs.

## Hints

1. Check what TypeScript infers inside the predicate.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/typescript/01-first/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How could a narrowing predicate change the return type?
- Why accept readonly inputs?
