# Combine dashboard requests

## Overview

Reports need both snapshots and live totals.

## Metadata

- Category — rxjs
- ID — rxjs-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Use forkJoin for completed calls and combineLatest for live updates.

## Requirements

- Use forkJoin for completed calls and combineLatest for live updates.
- Inputs 1,2 and 10 produce final total 12. Live changes recalculate after both emit.

## Expected Behavior

Inputs 1,2 and 10 produce final total 12. Live changes recalculate after both emit.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use forkJoin for completed calls and combineLatest for live updates.
- [ ] Inputs 1,2 and 10 produce final total 12. Live changes recalculate after both emit.

## Hints

1. Mark each source’s first emission and completion on a timeline.

## Playground

From the repository root run `npm start` and select rxjs-02. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 02-dashboard` for the solution tests.

## Follow-up Interview Questions

- What if one source completes without emitting?
- What if a live source never completes?
