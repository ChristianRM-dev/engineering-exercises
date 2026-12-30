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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Request /users.json once with HttpClient and render names keyed by ID.
- [ ] Ada appears before Lin. An empty response leaves no rows.

## Hints

1. Inspect the JSON array before choosing the response type.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/01-fetch-and-render/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- What happens if two views subscribe to the same HTTP observable?
- How would you preserve focus when the list refreshes?
