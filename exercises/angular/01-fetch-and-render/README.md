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

## Review

- Request /api/angular-01/users once with HttpClient and render names keyed by ID.
- Show loading, names, an empty list message or an error with retry.

## Files

- [Implementation](fetch-and-render.ts)
- [Tests](exercise.spec.ts)
- [Template](fetch-and-render.html)
- [Styles](fetch-and-render.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- What happens if two views subscribe to the same HTTP observable?
- How would you preserve focus when the list refreshes?
