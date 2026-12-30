# SignalStore order queue

## Overview

A dispatcher needs a local order queue.

## Metadata

- Category — ngrx
- ID — ngrx-01
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Use SignalStore to expose orders, a derived count and an enqueue method.

## Requirements

- Use SignalStore to expose orders, a derived count and an enqueue method.
- Adding A twice leaves one order and a count of one.

## Expected Behavior

Adding A twice leaves one order and a count of one.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use SignalStore to expose orders, a derived count and an enqueue method.
- [ ] Adding A twice leaves one order and a count of one.

## Hints

1. Decide which state belongs to a single queue instance.

## Playground

From the repository root run `npm start` and select ngrx-01. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 01-signal-store` for the solution tests.

## Follow-up Interview Questions

- How would you isolate queues for two dashboards?
- Where would you put asynchronous validation?
