# Partial dashboard failures

## Overview

Independent widgets should survive a failing neighbor.

## Metadata

- Category — javascript
- ID — javascript-04
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Start all loaders concurrently and retain input order.

## Requirements

- Start all loaders concurrently and retain input order.
- Return values for successes and null for each rejection or synchronous throw.

## Expected Behavior

Return values for successes and null for each rejection or synchronous throw.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Start all loaders concurrently and retain input order.
- [ ] Return values for successes and null for each rejection or synchronous throw.

## Hints

1. Test a synchronous exception before the first await.

## Playground

From the repository root run `npm start` and select javascript-04. Edit [challenge](challenge.js) or compare the [solution](solution.js). Run `npm test -- 04-resources` for the solution tests.

## Follow-up Interview Questions

- How would you limit simultaneous requests?
- How could callers distinguish a failed request from a valid null?
