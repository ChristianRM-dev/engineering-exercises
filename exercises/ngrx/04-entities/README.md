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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use NgRx Entity to normalize stock and expose all rows through a selector.
- [ ] Saving A twice updates its name without duplication. Delete A leaves no rows.

## Hints

1. Compare the stable ID list with the lookup table after an edit.

## Playground

From the repository root run `npm start` and select ngrx-04. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 04-entities` for the solution tests.

## Follow-up Interview Questions

- When should an update ignore a missing entity?
- How would you maintain a sorted view?
