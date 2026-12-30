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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Return a trailing debounce wrapper preserving arguments and receiver.
- [ ] Calls a and b within 20 ms save only b after the final delay.

## Hints

1. Draw a timeline with two calls less than one delay apart.

## Playground

From the repository root run `npm start` and select javascript-02. Edit [challenge](challenge.js) or compare the [solution](solution.js). Run `npm test -- 02-debounce` for the solution tests.

## Follow-up Interview Questions

- How would you expose flush and cancel?
- What happens to the receiver when passing a method directly?
