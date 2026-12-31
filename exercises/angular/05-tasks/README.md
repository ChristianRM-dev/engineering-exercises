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

## Review

- List tasks and support create, rename and delete by stable ID.
- Ignore blank names and preserve other rows when editing or removing a task.

## Files
- [Task service](services/tasks.service.ts)
- [Initial data](db.json)

- [Implementation](tasks.ts)
- [Tests](exercise.spec.ts)
- [Template](tasks.html)
- [Styles](tasks.css)

## Follow-up Interview Questions

- How would you roll back an optimistic deletion?
- What prevents two users overwriting each other’s edits?
