# Stock counter

## Overview

A picker checks remaining units.

## Metadata

- Category — signals
- ID — signals-01
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Challenge

Start at two and derive availability from a writable signal.

## Requirements

- Start at two and derive availability from a writable signal.
- Three picks leave zero and display Sold out.

## Expected Behavior

Three picks leave zero and display Sold out.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Start at two and derive availability from a writable signal.
- [ ] Three picks leave zero and display Sold out.

## Hints

1. Identify the single value a picker can change directly.

## Playground

From the repository root run `npm start` and select signals-01. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 01-stock` for the solution tests.

## Follow-up Interview Questions

- When is a computed value recalculated?
- How would you enforce the same stock rule on a server?
