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

## Review

- Tie a one-second interval to the component lifecycle.
- Two seconds produce two ticks. Destroying the component stops further changes.

## Files

- [Implementation](cleanup.ts)
- [Tests](exercise.spec.ts)
- [Template](cleanup.html)
- [Styles](cleanup.css)

## Follow-up Interview Questions

- How does service scope affect teardown?
- When does a finite HTTP request still need cancellation?
