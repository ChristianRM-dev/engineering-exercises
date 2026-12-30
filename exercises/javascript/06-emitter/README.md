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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use a closure to expose subscribe and emit. Return an idempotent unsubscribe per subscription.
- [ ] Two subscriptions to the same callback receive two calls. Removing one leaves the other active.

## Hints

1. Trace registrations separately from callback identities.

## Playground

From the repository root run `npm start` and select javascript-06. Edit [challenge](challenge.js) or compare the [solution](solution.js). Run `npm test -- 06-emitter` for the solution tests.

## Follow-up Interview Questions

- What if one listener removes another during delivery?
- How should a listener exception affect the remaining listeners?
