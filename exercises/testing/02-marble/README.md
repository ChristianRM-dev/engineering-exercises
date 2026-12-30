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

## Challenge

Write TestScheduler assertions for both modes using `a-b---|` as the source.

With a at frame 0 and b at frame 2, parallel emits at 3 and 5 while latest emits only at 5.

## Requirements

- Verify completion at frame 6 without wall-clock timers.
- With a at frame 0 and b at frame 2, parallel emits at 3 and 5 while latest emits only at 5.

## Expected Behavior

With a at frame 0 and b at frame 2, parallel emits at 3 and 5 while latest emits only at 5.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Both marble assertions include completion at frame 6.
- [ ] With a at frame 0 and b at frame 2, parallel emits at 3 and 5 while latest emits only at 5.

## Hints

1. Draw the subscription windows below the source marble diagram.

## Playground

From the repository root run `npm start` and select testing-02. Edit [challenge](challenge.spec.ts) or compare the [solution](solution.spec.ts). Run `npm test -- 02-marble` for the solution tests.

## Follow-up Interview Questions

- How can you prove cancellation even if no output was emitted?
- Which asynchronous operations escape virtual time?
