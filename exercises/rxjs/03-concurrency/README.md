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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Map latest, parallel, ordered and ignore modes to switchMap, mergeMap, concatMap and exhaustMap. Job 1 takes 30 ms and job 2 takes 10 ms.
- [ ] For simultaneous 1 and 2 expect [2], [2,1], [1,2] and [1] respectively.

## Hints

1. List job start times separately from completion times.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/rxjs/03-concurrency/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- Which policy protects a checkout from double clicks?
- How would you limit concurrent uploads to three?
