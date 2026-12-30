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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Start all loaders concurrently and retain input order.
- [ ] Return values for successes and null for each rejection or synchronous throw.

## Hints

1. Test a synchronous exception before the first await.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/javascript/04-resources/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you limit simultaneous requests?
- How could callers distinguish a failed request from a valid null?
