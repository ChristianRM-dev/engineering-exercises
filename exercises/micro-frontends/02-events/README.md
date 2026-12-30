# Recover a remote selection

## Overview

A dashboard must tolerate a missing inventory bundle.

## Metadata

- Category — micro-frontends
- ID — micro-frontends-02
- Priority — P1
- Difficulty — Hard
- Exercise type — Architecture
- Estimated time — Advanced (30–45 min)

## Challenge

Send a SKU from the remote to the shell and handle remote loading failures.

## Requirements

- Send a SKU from the remote to the shell and handle remote loading failures.
- Selecting Tea displays T1 in the shell. Simulate outage shows Unavailable and Retry. Retrying restores the tile.

## Expected Behavior

Selecting Tea displays T1 in the shell. Simulate outage shows Unavailable and Retry. Retrying restores the tile.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Send a SKU from the remote to the shell and handle remote loading failures.
- [ ] Selecting Tea displays T1 in the shell. Simulate outage shows Unavailable and Retry. Retrying restores the tile.

## Hints

1. Use Simulate outage to exercise the failure path.

## Playground

From the repository root run `npm start` and select micro-frontends-02. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 02-events` for the solution tests.

## Follow-up Interview Questions

- How would you validate event payloads across releases?
- How would you test recovery without relying on a cached bundle?
## Federation boundary

This single-app preview imports a local tile. For a real two-server setup, see the [original Native Federation example](https://github.com/ChristianRM-dev/engineering-exercises/tree/a230b61/exercises/micro-frontends/02-events). Native Federation uses ES modules and a remoteEntry.json manifest. Webpack Module Federation exposes modules through a remote container.
