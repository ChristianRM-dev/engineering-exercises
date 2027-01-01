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

## Optional online storage

Create a [MockAPI project](https://mockapi.io/) and a resource named `tasks`. Keep its generated ID and add a string field named `name`. Copy the full collection URL ending in `/tasks` into `tasksUrl` in [the task service](services/tasks.service.ts). Use sample data only. Anyone with access to the public endpoint may edit or delete it. Keep the URL out of shared commits.

Create a task, restart the app and reload the list to check persistence. Restore `/api/angular-05/tasks` for the isolated local fixture.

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
