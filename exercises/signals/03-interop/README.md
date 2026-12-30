# Bridge search state

## Overview

The directory UI uses signals while search uses streams.

## Metadata

- Category — signals
- ID — signals-03
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Bridge a query to RxJS and expose the delayed uppercase response as a signal.

## Requirements

- Bridge a query to RxJS and expose the delayed uppercase response as a signal.
- Start blank. Typing ada displays ADA after 50 ms and stale responses cannot overwrite it.

## Expected Behavior

Start blank. Typing ada displays ADA after 50 ms and stale responses cannot overwrite it.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Bridge a query to RxJS and expose the delayed uppercase response as a signal.
- [ ] Start blank. Typing ada displays ADA after 50 ms and stale responses cannot overwrite it.

## Hints

1. Identify the boundary where asynchronous work starts.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/signals/03-interop/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How does signal stabilization affect rapid writes?
- What happens when the source observable errors?
