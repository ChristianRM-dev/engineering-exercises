# Repair an OnPush badge

## Overview

A task badge stays stale after approval.

## Metadata

- Category — angular
- ID — angular-07
- Priority — P1
- Difficulty — Easy
- Exercise type — Debugging
- Estimated time — Quick (5–10 min)

## Review

- Keep OnPush and repair the parent update without manual change detection.
- Click Approve once. The child changes from Draft to Approved and the old object stays unchanged.

## Files

- [Implementation](onpush.ts)
- [Tests](exercise.spec.ts)
- [Template](onpush.html)
- [Styles](onpush.css)

## Follow-up Interview Questions

- Why might a click inside the badge hide the defect?
- What changes if the child consumes an observable through AsyncPipe?
