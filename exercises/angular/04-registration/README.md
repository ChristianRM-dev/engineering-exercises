# Validate an invitation

## Overview

An admin invites a colleague.

## Metadata

- Category — angular
- ID — angular-04
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Use a non-nullable reactive email control and show feedback after touch.

## Requirements

- Use a non-nullable reactive email control and show feedback after touch.
- Block malformed addresses. Submitting ada@example.org displays that address.

## Expected Behavior

Block malformed addresses. Submitting ada@example.org displays that address.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Use a non-nullable reactive email control and show feedback after touch.
- [ ] Block malformed addresses. Submitting ada@example.org displays that address.

## Hints

1. Compare an untouched blank control with a submitted blank control.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/04-registration/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you avoid sending a uniqueness check on every keystroke?
- Where should server validation messages live?
