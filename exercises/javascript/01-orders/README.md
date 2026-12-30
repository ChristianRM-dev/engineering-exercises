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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Filter unpaid orders and sum cents per currency without mutating inputs.
- [ ] Two paid USD orders of 3 and 4 total 7. Empty input returns an empty object.

## Hints

1. Use two currencies and an unpaid row in the same example.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/javascript/01-orders/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you handle a currency named constructor?
- When would a Map be preferable?
