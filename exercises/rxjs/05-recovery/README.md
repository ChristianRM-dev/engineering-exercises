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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Retry a failed factory twice before returning Offline.
- [ ] Stop on first success and call a permanently failing factory exactly three times.

## Hints

1. Count factory invocations separately from retry attempts.

## Playground

From the repository root run `npm start` and select rxjs-05. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 05-recovery` for the solution tests.

## Follow-up Interview Questions

- Which HTTP failures should bypass retries?
- How would you prevent synchronized retries across clients?
