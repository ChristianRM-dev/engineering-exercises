# Select a task

## Overview

A reusable row reports the selected task to its parent.

## Metadata

- Category — angular
- ID — angular-06
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Challenge

Pass Review down as a required input and handle a typed selection event.

## Requirements

- Pass Review down as a required input and handle a typed selection event.
- Clicking Review updates the parent selection from None to Review.

## Expected Behavior

Clicking Review updates the parent selection from None to Review.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Pass Review down as a required input and handle a typed selection event.
- [ ] Clicking Review updates the parent selection from None to Review.

## Hints

1. Identify which component owns the selected value.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/06-components/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- When is two-way binding appropriate here?
- How would you reuse the row in a read-only list?
