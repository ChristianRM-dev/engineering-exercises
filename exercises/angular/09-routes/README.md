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

Lazy load Report at the reports child route and protect navigation using a functional guard.

## Requirements

- Lazy load Report at the reports child route and protect navigation using a functional guard.
- Redirect anonymous users to the home child route. After sign-in, the reports child route displays Revenue.

## Expected Behavior

Redirect anonymous users to the home child route. After sign-in, the reports child route displays Revenue.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Lazy load Report at the reports child route and protect navigation using a functional guard.
- [ ] Redirect anonymous users to the home child route. After sign-in, the reports child route displays Revenue.

## Hints

1. Try a direct URL before testing the navigation link.

## Playground

From the repository root run `npm start` and select angular-09. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 09-routes` for the solution tests.

## Follow-up Interview Questions

- Can a route guard protect the underlying API?
- When would you use canMatch instead?
