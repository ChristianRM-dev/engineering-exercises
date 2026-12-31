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

## Review

- Use TestBed and the HTTP testing backend to check the service and component.
- Assert Loading before flush, Ada after success and Offline on HTTP 503. Verify no outstanding requests.

## Files

- [Implementation](directory.ts)
- [Tests](exercise.spec.ts)
- [Template](directory.html)
- [Styles](directory.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- How can you detect duplicate requests?
- Which behavior needs a browser-level test?
