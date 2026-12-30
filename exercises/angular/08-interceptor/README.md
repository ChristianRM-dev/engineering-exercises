# Mark internal requests

## Overview

Support must identify requests from the dashboard.

## Metadata

- Category — angular
- ID — angular-08
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Register a functional interceptor that adds X-Client with value dashboard only for /users.json.

## Requirements

- Register a functional interceptor that adds X-Client with value dashboard only for /users.json.
- The directory request carries the header and external requests remain unchanged.

## Expected Behavior

The directory request carries the header and external requests remain unchanged.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Register a functional interceptor that adds X-Client with value dashboard only for /users.json.
- [ ] The directory request carries the header and external requests remain unchanged.

## Hints

1. Compare the request reaching the backend with the original request.

## Playground

From the repository root run `npm start` and select angular-08. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 08-interceptor` for the solution tests.

## Follow-up Interview Questions

- How should interceptor order affect retry logging?
- How would you opt out for a single internal request?
