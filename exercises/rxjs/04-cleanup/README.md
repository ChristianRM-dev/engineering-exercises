# Stop polling on destroy

## Overview

A dashboard leaks active timers after navigation.

## Metadata

- Category — rxjs
- ID — rxjs-04
- Priority — P1
- Difficulty — Easy
- Exercise type — Debugging
- Estimated time — Quick (5–10 min)

## Challenge

Tie a one-second interval to the component lifecycle.

## Requirements

- Tie a one-second interval to the component lifecycle.
- Two seconds produce two ticks. Destroying the component stops further changes.

## Expected Behavior

Two seconds produce two ticks. Destroying the component stops further changes.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Tie a one-second interval to the component lifecycle.
- [ ] Two seconds produce two ticks. Destroying the component stops further changes.

## Hints

1. Count active subscriptions after navigating away and back.

## Playground

From the repository root run `npm start` and select rxjs-04. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 04-cleanup` for the solution tests.

## Follow-up Interview Questions

- How does service scope affect teardown?
- When does a finite HTTP request still need cancellation?
