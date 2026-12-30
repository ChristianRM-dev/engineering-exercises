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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Use SignalStore to expose orders, a derived count and an enqueue method.
- [ ] Adding A twice leaves one order and a count of one.

## Hints

1. Decide which state belongs to a single queue instance.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/ngrx/01-signal-store/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you isolate queues for two dashboards?
- Where would you put asynchronous validation?
