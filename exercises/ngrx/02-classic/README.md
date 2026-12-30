# Store ticket counts

## Overview

Support tracks unresolved tickets globally.

## Metadata

- Category — ngrx
- ID — ngrx-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Define open and resolve actions, a pure reducer and a memoized count selector.

## Requirements

- Define open and resolve actions, a pure reducer and a memoized count selector.
- Open twice and resolve three times. Count stops at zero.

## Expected Behavior

Open twice and resolve three times. Count stops at zero.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Define open and resolve actions, a pure reducer and a memoized count selector.
- [ ] Open twice and resolve three times. Count stops at zero.

## Hints

1. Trace one action from the button to the rendered count.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/ngrx/02-classic/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- What invalidates selector memoization?
- What makes a reducer safe to replay?
