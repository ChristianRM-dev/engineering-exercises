# Product update contracts

## Overview

Inventory edits must preserve identity.

## Metadata

- Category — typescript
- ID — typescript-04
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Use Pick for summaries, Omit and Partial for editable fields and Record for lookup.
- Patch stock immutably and return only ID and name in summaries.

## Files

- [Implementation](patch.ts)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- What does exactOptionalPropertyTypes change?
- How would you reject extra fields at runtime?
