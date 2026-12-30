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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Remove redundant synchronization effects and correct in-place signal updates.
- [ ] Two additions show 2 immediately and leave the original array empty.

## Hints

1. Compare the array reference before and after the first click.

## Playground

From the repository root run `npm start` and select signals-04. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 04-stale` for the solution tests.

## Follow-up Interview Questions

- Why can a template update while a computed value stays stale?
- When would an effect be appropriate here?
