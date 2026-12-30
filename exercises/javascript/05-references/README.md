# Fix a leaking profile edit

## Overview

Editing a draft changes the live profile.

## Metadata

- Category — javascript
- ID — javascript-05
- Priority — P1
- Difficulty — Easy
- Exercise type — Debugging
- Estimated time — Quick (5–10 min)

## Challenge

Fix the nested mutation while preserving unrelated references.

## Requirements

- Fix the nested mutation while preserving unrelated references.
- Editing the city to Lima leaves the original city Quito and keeps the preferences reference.

## Expected Behavior

Editing the city to Lima leaves the original city Quito and keeps the preferences reference.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Fix the nested mutation while preserving unrelated references.
- [ ] Editing the city to Lima leaves the original city Quito and keeps the preferences reference.

## Hints

1. Compare the identity of each nested object after copying.

## Playground

From the repository root run `npm start` and select javascript-05. Edit [challenge](challenge.js) or compare the [solution](solution.js). Run `npm test -- 05-references` for the solution tests.

## Follow-up Interview Questions

- When would a deep clone lose useful information?
- How would you catch mutations in development?
