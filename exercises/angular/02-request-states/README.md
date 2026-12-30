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

## Challenge

Show loading at startup and allow retry after failure.

## Requirements

- Show loading at startup and allow retry after failure.
- Render names on success, No users for [] and Retry on HTTP errors.

## Expected Behavior

Render names on success, No users for [] and Retry on HTTP errors.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Show loading at startup and allow retry after failure.
- [ ] Render names on success, No users for [] and Retry on HTTP errors.

## Hints

1. Draw the possible transitions from loading before editing the template.

## Playground

From the repository root run `npm start` and select angular-02. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 02-request-states` for the solution tests.

## Follow-up Interview Questions

- How would you stop an earlier request overwriting a retry?
- When should old rows stay visible during a refresh?
