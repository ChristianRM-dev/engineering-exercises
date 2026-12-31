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

## Review

- Share one in-flight HTTP call and replay its result for the component lifetime.
- A late subscriber reuses the response. Explicit refresh invalidates it and starts a new call.

## Files

- [Implementation](cache.ts)
- [Tests](exercise.spec.ts)
- [Template](cache.html)
- [Styles](cache.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- How should logout affect the cache?
- What happens when every subscriber leaves before a response?
