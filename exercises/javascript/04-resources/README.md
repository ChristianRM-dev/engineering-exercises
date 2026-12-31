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

## Review

- Start all loaders concurrently and retain input order.
- Return values for successes and null for each rejection or synchronous throw.

## Files

- [Implementation](resources.js)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- How would you limit simultaneous requests?
- How could callers distinguish a failed request from a valid null?
