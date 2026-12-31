# Debounce product search

## Overview

Fast typing produces obsolete results.

## Metadata

- Category — rxjs
- ID — rxjs-01
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Trim and deduplicate terms, wait 250 ms and cancel stale requests.
- A burst of a then ad produces only AD. Clearing returns an empty string.

## Files

- [Implementation](search.ts)
- [Tests](exercise.spec.ts)
- [Template](search.html)
- [Styles](search.css)

## Follow-up Interview Questions

- When does a pending request actually get cancelled?
- Where would you handle a single failed lookup?
