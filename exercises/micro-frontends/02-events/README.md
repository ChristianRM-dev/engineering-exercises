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
- Selecting Tea displays T1 in the shell. With the remote stopped a fresh shell shows Unavailable and Retry.

## Expected Behavior

Selecting Tea displays T1 in the shell. With the remote stopped a fresh shell shows Unavailable and Retry.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Send a SKU from the remote to the shell and handle remote loading failures.
- [ ] Selecting Tea displays T1 in the shell. With the remote stopped a fresh shell shows Unavailable and Retry.

## Hints

1. Test a cold shell startup with port 4201 unavailable.

## Playground

- [Open the shared workspace](../../../README.md). Select this exercise in the preview.
- Browse [challenge](challenge/) or [solution](solution/) files.
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/micro-frontends/02-events/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you validate event payloads across releases?
- How would you test recovery without relying on a cached bundle?
