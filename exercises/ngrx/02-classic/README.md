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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Define open and resolve actions, a pure reducer and a memoized count selector.
- [ ] Open twice and resolve three times. Count stops at zero.

## Hints

1. Trace one action from the button to the rendered count.

## Playground

From the repository root run `npm start` and select ngrx-02. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 02-classic` for the solution tests.

## Follow-up Interview Questions

- What invalidates selector memoization?
- What makes a reducer safe to replay?
