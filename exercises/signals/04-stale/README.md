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

## Review

- Remove redundant synchronization effects and correct in-place signal updates.
- Two additions show 2 immediately and leave the original array empty.

## Files

- [Implementation](stale.ts)
- [Tests](exercise.spec.ts)
- [Template](stale.html)
- [Styles](stale.css)

## Follow-up Interview Questions

- Why can a template update while a computed value stays stale?
- When would an effect be appropriate here?
