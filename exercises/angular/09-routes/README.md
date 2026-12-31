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

## Review

- Lazy load Report at the reports child route and protect navigation using a functional guard.
- Redirect anonymous users to the home child route. After sign-in, the reports child route displays Revenue.

## Files

- [Implementation](routes.ts)
- [Tests](exercise.spec.ts)
- [Template](routes.html)
- [Styles](routes.css)
- [Service](services/access.service.ts)

## Follow-up Interview Questions

- Can a route guard protect the underlying API?
- When would you use canMatch instead?
