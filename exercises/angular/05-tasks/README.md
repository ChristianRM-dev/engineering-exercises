# Task CRUD

## Overview

Reviewers maintain a local work queue.

## Metadata

- Category — angular
- ID — angular-05
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

List tasks and support create, rename and delete by stable ID.

## Requirements

- List tasks and support create, rename and delete by stable ID.
- Ignore blank names and preserve other rows when editing or removing a task.

## Expected Behavior

Ignore blank names and preserve other rows when editing or removing a task.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] List tasks and support create, rename and delete by stable ID.
- [ ] Ignore blank names and preserve other rows when editing or removing a task.

## Hints

1. Try deleting the first of two tasks with identical names.

## Playground

From the repository root run `npm start` and select angular-05. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 05-tasks` for the solution tests.

## Follow-up Interview Questions

- How would you roll back an optimistic deletion?
- What prevents two users overwriting each other’s edits?
