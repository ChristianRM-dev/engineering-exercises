# Debounce autosave

## Overview

An editor sends too many drafts.

## Metadata

- Category — javascript
- ID — javascript-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Return a trailing debounce wrapper preserving arguments and receiver.
- Calls a and b within 20 ms save only b after the final delay.

## Files

- [Implementation](debounce.js)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- How would you expose flush and cancel?
- What happens to the receiver when passing a method directly?
