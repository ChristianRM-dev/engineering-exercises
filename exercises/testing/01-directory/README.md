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

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Use TestBed and the HTTP testing backend to check the service and component.
- [ ] Assert Loading before flush, Ada after success and Offline on HTTP 503. Verify no outstanding requests.

## Hints

1. Locate the precise point at which the HTTP response becomes available.

## Playground

From the repository root run `npm start` and select testing-01. Edit [challenge](challenge.spec.ts) or compare the [solution](solution.spec.ts). Run `npm test -- 01-directory` for the solution tests.

## Follow-up Interview Questions

- How can you detect duplicate requests?
- Which behavior needs a browser-level test?
