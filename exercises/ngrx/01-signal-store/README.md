# SignalStore order queue

## Overview

A dispatcher needs a local order queue.

## Metadata

- Category — ngrx
- ID — ngrx-01
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Use SignalStore to expose orders, a derived count and an enqueue method.
- Adding A twice leaves one order and a count of one.

## Files

- [Implementation](signal-store.ts)
- [Tests](exercise.spec.ts)
- [Template](signal-store.html)
- [Styles](signal-store.css)

## Follow-up Interview Questions

- How would you isolate queues for two dashboards?
- Where would you put asynchronous validation?
