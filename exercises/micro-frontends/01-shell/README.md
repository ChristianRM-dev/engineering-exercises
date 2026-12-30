# Federate an inventory tile

## Overview

The dashboard deploys inventory independently.

## Metadata

- Category — micro-frontends
- ID — micro-frontends-01
- Priority — P1
- Difficulty — Hard
- Exercise type — Architecture
- Estimated time — Advanced (30–45 min)

## Challenge

Configure Native Federation for shell and remote. Expose ./Tile on port 4201.

## Requirements

- Configure Native Federation for shell and remote. Expose ./Tile on port 4201.
- Opening the shell on port 4200 renders Inventory from the remote.

## Expected Behavior

Opening the shell on port 4200 renders Inventory from the remote.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Configure Native Federation for shell and remote. Expose ./Tile on port 4201.
- [ ] Opening the shell on port 4200 renders Inventory from the remote.

## Hints

1. Check the remote manifest directly before debugging the shell.

## Playground

- [Open the shared workspace](../../../README.md). Select this exercise in the preview.
- Browse [challenge](challenge/) or [solution](solution/) files.
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/micro-frontends/01-shell/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- What happens if the two builds require incompatible Angular versions?
- How would you deploy a new exposure without breaking older shells?
