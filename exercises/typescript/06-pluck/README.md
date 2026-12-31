# Project a table column

## Overview

A grid exports one column at a time.

## Metadata

- Category — typescript
- ID — typescript-06
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Use keyof and indexed access to infer the result element type from a valid column.
- Extracting IDs preserves order and duplicates. Empty input yields an empty array.

## Files

- [Implementation](pluck.ts)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- How would you support optional columns?
- How could you preserve a tuple’s length?
