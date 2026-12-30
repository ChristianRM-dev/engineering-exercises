# Build a notification channel

## Overview

Multiple panels subscribe to local updates.

## Metadata

- Category — javascript
- ID — javascript-06
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Use a closure to expose subscribe and emit. Return an idempotent unsubscribe per subscription.

## Requirements

- Use a closure to expose subscribe and emit. Return an idempotent unsubscribe per subscription.
- Two subscriptions to the same callback receive two calls. Removing one leaves the other active.

## Expected Behavior

Two subscriptions to the same callback receive two calls. Removing one leaves the other active.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Use a closure to expose subscribe and emit. Return an idempotent unsubscribe per subscription.
- [ ] Two subscriptions to the same callback receive two calls. Removing one leaves the other active.

## Hints

1. Trace registrations separately from callback identities.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/javascript/06-emitter/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- What if one listener removes another during delivery?
- How should a listener exception affect the remaining listeners?
