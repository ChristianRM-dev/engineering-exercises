# Type an API client

## Overview

Two endpoints return incompatible shapes.

## Metadata

- Category — typescript
- ID — typescript-05
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Infer response types from route literals and reject unsupported routes at compile time.

## Requirements

- Infer response types from route literals and reject unsupported routes at compile time.
- Awaiting /count gives 1 and /users returns an array containing Ada.

## Expected Behavior

Awaiting /count gives 1 and /users returns an array containing Ada.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Infer response types from route literals and reject unsupported routes at compile time.
- [ ] Awaiting /count gives 1 and /users returns an array containing Ada.

## Hints

1. Write different expected return types for the two call sites.

## Playground

From the repository root run `npm start` and select typescript-05. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 05-client` for the solution tests.

## Follow-up Interview Questions

- How would you represent HTTP errors in the contract?
- What happens when the route is a union?
