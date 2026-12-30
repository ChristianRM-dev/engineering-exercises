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

## Challenge

Handle load actions with an effect and dispatch success or failure for /names.json.

## Requirements

- Handle load actions with an effect and dispatch success or failure for /names.json.
- Show Loading immediately, Offline on failure and Ada after a successful retry.

## Expected Behavior

Show Loading immediately, Offline on failure and Ada after a successful retry.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Handle load actions with an effect and dispatch success or failure for /names.json.
- [ ] Show Loading immediately, Offline on failure and Ada after a successful retry.

## Hints

1. Trace the action stream after the first failed request.

## Playground

From the repository root run `npm start` and select ngrx-03. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 03-effects` for the solution tests.

## Follow-up Interview Questions

- Where could error handling terminate the effect?
- How would you ignore duplicate loads while busy?
