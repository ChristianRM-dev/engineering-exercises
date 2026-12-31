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

## Review

- Send a SKU from the remote to the shell and handle remote loading failures.
- Selecting Tea displays T1 in the shell. Simulate outage shows Unavailable and Retry. Retrying restores the tile.

## Files

- [Implementation](events.ts)
- [Tests](exercise.spec.ts)
- [Template](events.html)
- [Styles](events.css)

## Follow-up Interview Questions

- How would you validate event payloads across releases?
- How would you test recovery without relying on a cached bundle?
## Federation boundary

This single-app preview imports a local tile. For a real two-server setup, see the [original Native Federation example](https://github.com/ChristianRM-dev/engineering-exercises/tree/a230b61/exercises/micro-frontends/02-events). Native Federation uses ES modules and a remoteEntry.json manifest. Webpack Module Federation exposes modules through a remote container.
