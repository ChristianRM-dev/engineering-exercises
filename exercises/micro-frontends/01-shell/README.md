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

## Review

- Load the Tile export from tile.ts on demand and display it in the shell.
- The shell renders Inventory after the tile loads.

## Files

- [Implementation](shell.ts)
- [Tests](exercise.spec.ts)
- [Template](shell.html)
- [Styles](shell.css)

## Follow-up Interview Questions

- What happens if the two builds require incompatible Angular versions?
- How would you deploy a new exposure without breaking older shells?
## Federation boundary

This single-app preview imports a local tile. For a real two-server setup, see the [original Native Federation example](https://github.com/ChristianRM-dev/engineering-exercises/tree/a230b61/exercises/micro-frontends/01-shell). Native Federation uses ES modules and a remoteEntry.json manifest. Webpack Module Federation exposes modules through a remote container.
