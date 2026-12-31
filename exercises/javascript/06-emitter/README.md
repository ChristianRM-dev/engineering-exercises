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

## Review

- Use a closure to expose subscribe and emit. Return an idempotent unsubscribe per subscription.
- Two subscriptions to the same callback receive two calls. Removing one leaves the other active.

## Files

- [Implementation](emitter.js)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- What if one listener removes another during delivery?
- How should a listener exception affect the remaining listeners?
