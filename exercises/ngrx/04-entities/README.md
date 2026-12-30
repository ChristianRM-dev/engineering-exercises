# Normalize stock items

## Overview

An inventory list gets duplicate IDs during updates.

## Metadata

- Category — ngrx
- ID — ngrx-04
- Priority — P1
- Difficulty — Hard
- Exercise type — Implementation
- Estimated time — Advanced (30–45 min)

## Challenge

Use NgRx Entity to normalize stock and expose all rows through a selector.

## Requirements

- Use NgRx Entity to normalize stock and expose all rows through a selector.
- Saving A twice updates its name without duplication. Delete A leaves no rows.

## Expected Behavior

Saving A twice updates its name without duplication. Delete A leaves no rows.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Use NgRx Entity to normalize stock and expose all rows through a selector.
- [ ] Saving A twice updates its name without duplication. Delete A leaves no rows.

## Hints

1. Compare the stable ID list with the lookup table after an edit.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/ngrx/04-entities/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- When should an update ignore a missing entity?
- How would you maintain a sorted view?
