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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Start at two and derive availability from a writable signal.
- [ ] Three picks leave zero and display Sold out.

## Hints

1. Identify the single value a picker can change directly.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/signals/01-stock/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- When is a computed value recalculated?
- How would you enforce the same stock rule on a server?
