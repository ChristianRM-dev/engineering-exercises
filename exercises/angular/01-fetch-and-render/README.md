# Fetch the team directory

## Overview

Support needs a directory on page load.

## Metadata

- Category — angular
- ID — angular-01
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Challenge

Request /users.json once with HttpClient and render names keyed by ID.

## Requirements

- Request /users.json once with HttpClient and render names keyed by ID.
- Ada appears before Lin. An empty response leaves no rows.

## Expected Behavior

Ada appears before Lin. An empty response leaves no rows.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Request /users.json once with HttpClient and render names keyed by ID.
- [ ] Ada appears before Lin. An empty response leaves no rows.

## Hints

1. Inspect the JSON array before choosing the response type.

## Playground

From the repository root run `npm start` and select angular-01. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 01-fetch-and-render` for the solution tests.

## Follow-up Interview Questions

- What happens if two views subscribe to the same HTTP observable?
- How would you preserve focus when the list refreshes?
