# Validate user payloads

## Overview

A directory receives unknown JSON.

## Metadata

- Category — typescript
- ID — typescript-02
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Review

- Narrow unknown values to users with a finite numeric ID and nonempty string name.
- Reject arrays, null, blank names and string IDs.

## Files

- [Implementation](guard.ts)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- What can go wrong if a type predicate lies?
- How would you report every invalid field?
