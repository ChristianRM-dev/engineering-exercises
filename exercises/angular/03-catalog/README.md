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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Search by trimmed case-insensitive substring, toggle stock only and sort by price ascending.
- [ ] Blank search shows all rows. Stock only excludes Tea.

## Hints

1. Write down the original order before changing any filters.

## Playground

From the repository root run `npm start` and select angular-03. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 03-catalog` for the solution tests.

## Follow-up Interview Questions

- Which operations would move to the server for a million products?
- How would you handle accented search terms?
