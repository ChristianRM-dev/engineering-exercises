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

## Review

- Map latest, parallel, ordered and ignore modes to switchMap, mergeMap, concatMap and exhaustMap. Job 1 takes 30 ms and job 2 takes 10 ms.
- For simultaneous 1 and 2 expect [2], [2,1], [1,2] and [1] respectively.

## Files

- [Implementation](concurrency.ts)
- [Tests](exercise.spec.ts)
- [Template](concurrency.html)
- [Styles](concurrency.css)

## Follow-up Interview Questions

- Which policy protects a checkout from double clicks?
- How would you limit concurrent uploads to three?
