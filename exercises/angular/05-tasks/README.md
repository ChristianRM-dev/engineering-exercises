# Task CRUD with Reactive Forms

## Overview

Reviewers maintain a shared online work queue.

## Metadata

- Category — angular
- ID — angular-05
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- List tasks and support create, rename and delete by stable ID.
- Use one reactive form for creation and editing. Trim names and require 3–60 characters. Keep the draft on failure.

## Files

- [Task service](services/tasks.service.ts)
- [Implementation](tasks.ts)
- [Tests](exercise.spec.ts)
- [Template](tasks.html)
- [Styles](tasks.css)

## Follow-up Interview Questions

- Why reset the form only after the server confirms a change?
- How would you roll back an optimistic deletion?
- What prevents two users overwriting each other’s edits?
