# Group paid orders

## Overview

Finance needs totals by currency.

## Metadata

- Category — javascript
- ID — javascript-01
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Challenge

Filter unpaid orders and sum cents per currency without mutating inputs.

## Requirements

- Filter unpaid orders and sum cents per currency without mutating inputs.
- Two paid USD orders of 3 and 4 total 7. Empty input returns an empty object.

## Expected Behavior

Two paid USD orders of 3 and 4 total 7. Empty input returns an empty object.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Filter unpaid orders and sum cents per currency without mutating inputs.
- [ ] Two paid USD orders of 3 and 4 total 7. Empty input returns an empty object.

## Hints

1. Use two currencies and an unpaid row in the same example.

## Playground

From the repository root run `npm start` and select javascript-01. Edit [challenge](challenge.js) or compare the [solution](solution.js). Run `npm test -- 01-orders` for the solution tests.

## Follow-up Interview Questions

- How would you handle a currency named constructor?
- When would a Map be preferable?
