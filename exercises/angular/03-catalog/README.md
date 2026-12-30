# Filter inventory

## Overview

Warehouse staff need a compact product finder.

## Metadata

- Category — angular
- ID — angular-03
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Search by trimmed case-insensitive substring, toggle stock only and sort by price ascending.

## Requirements

- Search by trimmed case-insensitive substring, toggle stock only and sort by price ascending.
- Blank search shows all rows. Stock only excludes Tea.

## Expected Behavior

Blank search shows all rows. Stock only excludes Tea.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Search by trimmed case-insensitive substring, toggle stock only and sort by price ascending.
- [ ] Blank search shows all rows. Stock only excludes Tea.

## Hints

1. Write down the original order before changing any filters.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/03-catalog/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- Which operations would move to the server for a million products?
- How would you handle accented search terms?
