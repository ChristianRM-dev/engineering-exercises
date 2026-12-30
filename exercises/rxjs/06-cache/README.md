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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Share one in-flight HTTP call and replay its result for the component lifetime.
- [ ] A late subscriber reuses the response. Explicit refresh invalidates it and starts a new call.

## Hints

1. Compare overlapping subscribers with a subscriber arriving after completion.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/rxjs/06-cache/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How should logout affect the cache?
- What happens when every subscriber leaves before a response?
