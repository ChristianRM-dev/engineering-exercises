# Predict event order

## Overview

A telemetry log appears out of order.

## Metadata

- Category — javascript
- ID — javascript-03
- Priority — P0
- Difficulty — Easy
- Exercise type — Code comprehension
- Estimated time — Quick (5–10 min)

## Challenge

Read trace and predict its four entries before running it. Explain the two queues.

## Requirements

- Read trace and predict its four entries before running it. Explain the two queues.
- The prediction must equal the observed array without changing trace.

## Expected Behavior

The prediction must equal the observed array without changing trace.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Read trace and predict its four entries before running it. Explain the two queues.
- [ ] The prediction must equal the observed array without changing trace.

## Hints

1. Mark each statement as synchronous work or a queued callback.

## Playground

From the repository root run `npm start` and select javascript-03. Edit [challenge](challenge.js) or compare the [solution](solution.js). Run `npm test -- 03-event-loop` for the solution tests.

## Follow-up Interview Questions

- What changes if a promise queues another promise?
- How can a microtask loop delay painting?
