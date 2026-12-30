# Debounce product search

## Overview

Fast typing produces obsolete results.

## Metadata

- Category — rxjs
- ID — rxjs-01
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Trim and deduplicate terms, wait 250 ms and cancel stale requests.

## Requirements

- Trim and deduplicate terms, wait 250 ms and cancel stale requests.
- A burst of a then ad produces only AD. Clearing returns an empty string.

## Expected Behavior

A burst of a then ad produces only AD. Clearing returns an empty string.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Trim and deduplicate terms, wait 250 ms and cancel stale requests.
- [ ] A burst of a then ad produces only AD. Clearing returns an empty string.

## Hints

1. Sketch input times and response times on separate lines.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/rxjs/01-search/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- When does a pending request actually get cancelled?
- Where would you handle a single failed lookup?
