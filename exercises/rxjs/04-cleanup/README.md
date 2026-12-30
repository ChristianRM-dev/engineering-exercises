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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Tie a one-second interval to the component lifecycle.
- [ ] Two seconds produce two ticks. Destroying the component stops further changes.

## Hints

1. Count active subscriptions after navigating away and back.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/rxjs/04-cleanup/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How does service scope affect teardown?
- When does a finite HTTP request still need cancellation?
