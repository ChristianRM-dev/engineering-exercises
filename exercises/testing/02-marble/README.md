# Test overlapping jobs

## Overview

Search and upload share a timing pipeline.

## Metadata

- Category — testing
- ID — testing-02
- Priority — P1
- Difficulty — Hard
- Exercise type — Implementation
- Estimated time — Advanced (30–45 min)

## Review

- Verify completion at frame 6 without wall-clock timers.
- With a at frame 0 and b at frame 2, parallel emits at 3 and 5 while latest emits only at 5.

## Files

- [Implementation](marble.ts)
- [Tests](exercise.spec.ts)
- [Template](marble.html)
- [Styles](marble.css)

## Follow-up Interview Questions

- How can you prove cancellation even if no output was emitted?
- Which asynchronous operations escape virtual time?
