# Cart totals

## Overview

A cashier adjusts order quantities.

## Metadata

- Category — signals
- ID — signals-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Compute item count and total cents from cart lines. Prevent negative quantities.

## Requirements

- Compute item count and total cents from cart lines. Prevent negative quantities.
- Initially show 3 items and 450 cents. Removing Tea leaves 2 and 200.

## Expected Behavior

Initially show 3 items and 450 cents. Removing Tea leaves 2 and 200.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Compute item count and total cents from cart lines. Prevent negative quantities.
- [ ] Initially show 3 items and 450 cents. Removing Tea leaves 2 and 200.

## Hints

1. Write down which quantities affect both totals.

## Playground

From the repository root run `npm start` and select signals-02. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 02-cart` for the solution tests.

## Follow-up Interview Questions

- How would you handle mixed currencies?
- What changes if a product price changes during checkout?
