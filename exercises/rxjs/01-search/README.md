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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Trim and deduplicate terms, wait 250 ms and cancel stale requests.
- [ ] A burst of a then ad produces only AD. Clearing returns an empty string.

## Hints

1. Sketch input times and response times on separate lines.

## Playground

From the repository root run `npm start` and select rxjs-01. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 01-search` for the solution tests.

## Follow-up Interview Questions

- When does a pending request actually get cancelled?
- Where would you handle a single failed lookup?
