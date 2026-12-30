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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Register a functional interceptor that adds X-Client with value dashboard only for /users.json.
- [ ] The directory request carries the header and external requests remain unchanged.

## Hints

1. Compare the request reaching the backend with the original request.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/08-interceptor/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How should interceptor order affect retry logging?
- How would you opt out for a single internal request?
