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

## Challenge

Keep OnPush and repair the parent update without manual change detection.

## Requirements

- Keep OnPush and repair the parent update without manual change detection.
- Click Approve once. The child changes from Draft to Approved and the old object stays unchanged.

## Expected Behavior

Click Approve once. The child changes from Draft to Approved and the old object stays unchanged.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Keep OnPush and repair the parent update without manual change detection.
- [ ] Click Approve once. The child changes from Draft to Approved and the old object stays unchanged.

## Hints

1. Compare the input before and after the click by identity.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/angular/07-onpush/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- Why might a click inside the badge hide the defect?
- What changes if the child consumes an observable through AsyncPipe?
