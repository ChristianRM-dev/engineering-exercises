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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use a non-nullable reactive email control and show feedback after touch.
- [ ] Block malformed addresses. Submitting ada@example.org displays that address.

## Hints

1. Compare an untouched blank control with a submitted blank control.

## Playground

From the repository root run `npm start` and select angular-04. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 04-registration` for the solution tests.

## Follow-up Interview Questions

- How would you avoid sending a uniqueness check on every keystroke?
- Where should server validation messages live?
