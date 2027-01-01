# HTTP request states (advanced)

## Overview

Show request progress and let users retry a failed directory lookup.

## Metadata

- Category — angular
- ID — angular-02
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Use switchMap to start a fresh request on each retry.
- Show loading, names, an empty list message or an error with retry.

## Files

- [Implementation](request-states.ts)
- [Tests](exercise.spec.ts)
- [Template](request-states.html)
- [Styles](request-states.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- Why is there no manual unsubscribe? Each GET completes, but the retry stream stays active. By default, [toSignal](https://angular.dev/ecosystem/rxjs-interop) subscribes immediately and uses the component’s DestroyRef to unsubscribe on destruction. This also cancels any pending HTTP request. See the cancellation test in [exercise.spec.ts](exercise.spec.ts).
- What happens if two views subscribe to the same HTTP observable?
- How would you preserve focus when the list refreshes?
