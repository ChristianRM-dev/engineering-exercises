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

## Review

- Use forkJoin for completed calls and combineLatest for live updates.
- Inputs 1,2 and 10 produce final total 12. Live changes recalculate after both emit.

## Files

- [Implementation](dashboard.ts)
- [Tests](exercise.spec.ts)
- [Template](dashboard.html)
- [Styles](dashboard.css)

## Follow-up Interview Questions

- What if one source completes without emitting?
- What if a live source never completes?
