# Recover an order lookup

## Overview

A flaky lookup must not leave a blank panel.

## Metadata

- Category — rxjs
- ID — rxjs-05
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Retry a failed factory twice before returning Offline.

## Requirements

- Retry a failed factory twice before returning Offline.
- Stop on first success and call a permanently failing factory exactly three times.

## Expected Behavior

Stop on first success and call a permanently failing factory exactly three times.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Retry a failed factory twice before returning Offline.
- [ ] Stop on first success and call a permanently failing factory exactly three times.

## Hints

1. Count factory invocations separately from retry attempts.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/rxjs/05-recovery/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- Which HTTP failures should bypass retries?
- How would you prevent synchronized retries across clients?
