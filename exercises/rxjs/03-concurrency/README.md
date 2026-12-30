# Choose a flattening operator

## Overview

The same job queue serves search, uploads, saves and checkout.

## Metadata

- Category — rxjs
- ID — rxjs-03
- Priority — P0
- Difficulty — Hard
- Exercise type — Implementation
- Estimated time — Advanced (30–45 min)

## Challenge

Map latest, parallel, ordered and ignore modes to switchMap, mergeMap, concatMap and exhaustMap. Job 1 takes 30 ms and job 2 takes 10 ms.

## Requirements

- Map latest, parallel, ordered and ignore modes to switchMap, mergeMap, concatMap and exhaustMap. Job 1 takes 30 ms and job 2 takes 10 ms.
- For simultaneous 1 and 2 expect [2], [2,1], [1,2] and [1] respectively.

## Expected Behavior

For simultaneous 1 and 2 expect [2], [2,1], [1,2] and [1] respectively.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Map latest, parallel, ordered and ignore modes to switchMap, mergeMap, concatMap and exhaustMap. Job 1 takes 30 ms and job 2 takes 10 ms.
- [ ] For simultaneous 1 and 2 expect [2], [2,1], [1,2] and [1] respectively.

## Hints

1. List job start times separately from completion times.

## Playground

From the repository root run `npm start` and select rxjs-03. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 03-concurrency` for the solution tests.

## Follow-up Interview Questions

- Which policy protects a checkout from double clicks?
- How would you limit concurrent uploads to three?
