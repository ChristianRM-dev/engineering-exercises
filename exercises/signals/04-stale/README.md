# Repair stale totals

## Overview

A dispatch panel shows a stale count.

## Metadata

- Category — signals
- ID — signals-04
- Priority — P1
- Difficulty — Medium
- Exercise type — Debugging
- Estimated time — Standard (15–25 min)

## Challenge

Remove redundant synchronization effects and correct in-place signal updates.

## Requirements

- Remove redundant synchronization effects and correct in-place signal updates.
- Two additions show 2 immediately and leave the original array empty.

## Expected Behavior

Two additions show 2 immediately and leave the original array empty.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Remove redundant synchronization effects and correct in-place signal updates.
- [ ] Two additions show 2 immediately and leave the original array empty.

## Hints

1. Compare the array reference before and after the first click.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/signals/04-stale/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- Why can a template update while a computed value stays stale?
- When would an effect be appropriate here?
