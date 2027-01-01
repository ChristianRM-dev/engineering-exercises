# Load users with Effects

## Overview

A shared team panel must recover from outages.

## Metadata

- Category — ngrx
- ID — ngrx-03
- Priority — P1
- Difficulty — Hard
- Exercise type — Implementation
- Estimated time — Advanced (30–45 min)

## Review

- Handle load actions with an effect and dispatch success or failure for the MockAPI users collection.
- Show Loading immediately, Offline on failure and Ada after a successful retry.

## Files

- [Implementation](effects.ts)
- [Tests](exercise.spec.ts)
- [Template](effects.html)
- [Styles](effects.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- Where could error handling terminate the effect?
- How would you ignore duplicate loads while busy?
