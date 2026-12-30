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

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] List tasks and support create, rename and delete by stable ID.
- [ ] Ignore blank names and preserve other rows when editing or removing a task.

## Hints

1. Try deleting the first of two tasks with identical names.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/05-tasks/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How would you roll back an optimistic deletion?
- What prevents two users overwriting each other’s edits?
