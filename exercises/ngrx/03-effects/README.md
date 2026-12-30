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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Handle load actions with an effect and dispatch success or failure for /names.json.
- [ ] Show Loading immediately, Offline on failure and Ada after a successful retry.

## Hints

1. Trace the action stream after the first failed request.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/ngrx/03-effects/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- Where could error handling terminate the effect?
- How would you ignore duplicate loads while busy?
