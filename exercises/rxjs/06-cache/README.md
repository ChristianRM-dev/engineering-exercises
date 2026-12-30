# Share directory requests

## Overview

Two panels request the same directory.

## Metadata

- Category — rxjs
- ID — rxjs-06
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Share one in-flight HTTP call and replay its result for the component lifetime.

## Requirements

- Share one in-flight HTTP call and replay its result for the component lifetime.
- A late subscriber reuses the response. Explicit refresh invalidates it and starts a new call.

## Expected Behavior

A late subscriber reuses the response. Explicit refresh invalidates it and starts a new call.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Share one in-flight HTTP call and replay its result for the component lifetime.
- [ ] A late subscriber reuses the response. Explicit refresh invalidates it and starts a new call.

## Hints

1. Compare overlapping subscribers with a subscriber arriving after completion.

## Playground

From the repository root run `npm start` and select rxjs-06. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 06-cache` for the solution tests.

## Follow-up Interview Questions

- How should logout affect the cache?
- What happens when every subscriber leaves before a response?
