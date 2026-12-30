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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Compute item count and total cents from cart lines. Prevent negative quantities.
- [ ] Initially show 3 items and 450 cents. Removing Tea leaves 2 and 200.

## Hints

1. Write down which quantities affect both totals.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/signals/02-cart/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you handle mixed currencies?
- What changes if a product price changes during checkout?
