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

## Review

- Search by trimmed case-insensitive substring, toggle stock only and sort by price ascending.
- Blank search shows all rows. Stock only excludes Tea.

## Files

- [Implementation](catalog.ts)
- [Tests](exercise.spec.ts)
- [Template](catalog.html)
- [Styles](catalog.css)

## Follow-up Interview Questions

- Which operations would move to the server for a million products? Compare [angular-11](../11-paged-directory/).
- How would you handle accented search terms?
