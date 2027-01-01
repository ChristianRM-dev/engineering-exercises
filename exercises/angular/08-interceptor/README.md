# Mark internal requests

## Overview

Support must identify requests from the dashboard.

## Metadata

- Category — angular
- ID — angular-08
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Implement a functional interceptor that adds X-Client with value dashboard only for opted-in requests to the MockAPI users collection.
- The directory request carries the header and external requests remain unchanged.

## Files

- [Implementation](interceptor.ts)
- [Tests](exercise.spec.ts)
- [Template](interceptor.html)
- [Styles](interceptor.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- How should interceptor order affect retry logging?
- How would you opt out for a single internal request?
