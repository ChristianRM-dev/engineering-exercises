# Directory request states

## Overview

Operators need to distinguish an outage from an empty team.

## Metadata

- Category — angular
- ID — angular-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Show loading at startup and allow retry after failure.
- Render names on success, No users for [] and Retry on HTTP errors.

## Files

- [Implementation](request-states.ts)
- [Tests](exercise.spec.ts)
- [Template](request-states.html)
- [Styles](request-states.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- How would you stop an earlier request overwriting a retry?
- When should old rows stay visible during a refresh?
