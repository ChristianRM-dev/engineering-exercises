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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Fix the nested mutation while preserving unrelated references.
- [ ] Editing the city to Lima leaves the original city Quito and keeps the preferences reference.

## Hints

1. Compare the identity of each nested object after copying.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/javascript/05-references/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- When would a deep clone lose useful information?
- How would you catch mutations in development?
