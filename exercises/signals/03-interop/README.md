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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Bridge a query to RxJS and expose the delayed uppercase response as a signal.
- [ ] Start blank. Typing ada displays ADA after 50 ms and stale responses cannot overwrite it.

## Hints

1. Identify the boundary where asynchronous work starts.

## Playground

From the repository root run `npm start` and select signals-03. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 03-interop` for the solution tests.

## Follow-up Interview Questions

- How does signal stabilization affect rapid writes?
- What happens when the source observable errors?
