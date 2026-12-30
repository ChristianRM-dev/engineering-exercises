# Protect lazy reports

## Overview

Reports are available to signed-in users.

## Metadata

- Category — angular
- ID — angular-09
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Lazy load Report at /reports and protect navigation using a functional guard.

## Requirements

- Lazy load Report at /reports and protect navigation using a functional guard.
- Redirect anonymous users to /home. After sign-in /reports displays Revenue.

## Expected Behavior

Redirect anonymous users to /home. After sign-in /reports displays Revenue.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Lazy load Report at /reports and protect navigation using a functional guard.
- [ ] Redirect anonymous users to /home. After sign-in /reports displays Revenue.

## Hints

1. Try a direct URL before testing the navigation link.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/09-routes/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- Can a route guard protect the underlying API?
- When would you use canMatch instead?
