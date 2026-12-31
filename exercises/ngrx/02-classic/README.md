# Store ticket counts

## Overview

Support tracks unresolved tickets globally.

## Metadata

- Category — ngrx
- ID — ngrx-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Define open and resolve actions, a pure reducer and a memoized count selector.
- Open twice and resolve three times. Count stops at zero.

## Files

- [Implementation](classic.ts)
- [Tests](exercise.spec.ts)
- [Template](classic.html)
- [Styles](classic.css)

## Follow-up Interview Questions

- What invalidates selector memoization?
- What makes a reducer safe to replay?
