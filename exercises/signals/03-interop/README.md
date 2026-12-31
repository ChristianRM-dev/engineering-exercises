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

## Review

- Bridge a query to RxJS and expose the delayed uppercase response as a signal.
- Start blank. Typing ada displays ADA after 50 ms and stale responses cannot overwrite it.

## Files

- [Implementation](interop.ts)
- [Tests](exercise.spec.ts)
- [Template](interop.html)
- [Styles](interop.css)

## Follow-up Interview Questions

- How does signal stabilization affect rapid writes?
- What happens when the source observable errors?
