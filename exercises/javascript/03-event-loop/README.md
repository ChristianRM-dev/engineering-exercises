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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Read trace and predict its four entries before running it. Explain the two queues.
- [ ] The prediction must equal the observed array without changing trace.

## Hints

1. Mark each statement as synchronous work or a queued callback.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/javascript/03-event-loop/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- What changes if a promise queues another promise?
- How can a microtask loop delay painting?
