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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Infer response types from route literals and reject unsupported routes at compile time.
- [ ] Awaiting /count gives 1 and /users returns an array containing Ada.

## Hints

1. Write different expected return types for the two call sites.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/typescript/05-client/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you represent HTTP errors in the contract?
- What happens when the route is a union?
