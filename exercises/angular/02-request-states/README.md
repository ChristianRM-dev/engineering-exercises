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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Show loading at startup and allow retry after failure.
- [ ] Render names on success, No users for [] and Retry on HTTP errors.

## Hints

1. Draw the possible transitions from loading before editing the template.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/02-request-states/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you stop an earlier request overwriting a retry?
- When should old rows stay visible during a refresh?
