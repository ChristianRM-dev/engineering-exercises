# Debounce autosave

## Overview

An editor sends too many drafts.

## Metadata

- Category — javascript
- ID — javascript-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Return a trailing debounce wrapper preserving arguments and receiver.

## Requirements

- Return a trailing debounce wrapper preserving arguments and receiver.
- Calls a and b within 20 ms save only b after the final delay.

## Expected Behavior

Calls a and b within 20 ms save only b after the final delay.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Return a trailing debounce wrapper preserving arguments and receiver.
- [ ] Calls a and b within 20 ms save only b after the final delay.

## Hints

1. Draw a timeline with two calls less than one delay apart.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/javascript/02-debounce/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you expose flush and cancel?
- What happens to the receiver when passing a method directly?
