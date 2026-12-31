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

## Review

- Infer response types from route literals and reject unsupported routes at compile time.
- Awaiting /count gives 1 and /users returns an array containing Ada.

## Files

- [Implementation](client.ts)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- How would you represent HTTP errors in the contract?
- What happens when the route is a union?
