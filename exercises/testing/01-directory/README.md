# Test the directory

## Overview

A regression hid failed directory loads.

## Metadata

- Category — testing
- ID — testing-01
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Challenge

Use TestBed and the HTTP testing backend to check the service and component.

## Requirements

- Use TestBed and the HTTP testing backend to check the service and component.
- Assert Loading before flush, Ada after success and Offline on HTTP 503. Verify no outstanding requests.

## Expected Behavior

Assert Loading before flush, Ada after success and Offline on HTTP 503. Verify no outstanding requests.

## Constraints

Use the supplied local fixtures and preserve the public API. Work in the challenge directory.

## Acceptance Criteria

- [ ] Use TestBed and the HTTP testing backend to check the service and component.
- [ ] Assert Loading before flush, Ada after success and Offline on HTTP 503. Verify no outstanding requests.

## Hints

1. Locate the precise point at which the HTTP response becomes available.

## Playground

- Open Challenge in StackBlitz — pending publication. [Challenge files](challenge/)
- Open Solution in StackBlitz — pending publication. [Solution files](solution/)
- Run locally from [challenge](challenge/) or [solution](solution/) with `npm ci && npm start`.
- Run with Docker from the repository root using `LAB=exercises/testing/01-directory/challenge docker compose up --build`. Substitute solution to compare.

## Follow-up Interview Questions

- How can you detect duplicate requests?
- Which behavior needs a browser-level test?
