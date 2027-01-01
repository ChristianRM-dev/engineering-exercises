# Fetch the team directory

## Overview

Support needs a directory on page load.

## Metadata

- Category — angular
- ID — angular-01
- Priority — P0
- Difficulty — Easy
- Exercise type — Implementation
- Estimated time — Quick (5–10 min)

## Review

- Request the MockAPI users collection once with HttpClient and render names keyed by ID.
- Use toSignal with an empty initial list. See angular-02 for request states and retries.

## Files

- [Implementation](fetch-and-render.ts)
- [Tests](exercise.spec.ts)
- [Template](fetch-and-render.html)
- [Styles](fetch-and-render.css)
- [Service](services/directory.service.ts)

## Follow-up Interview Questions

- Why is there no manual unsubscribe? A GET normally completes after its response. By default, [toSignal](https://angular.dev/ecosystem/rxjs-interop) subscribes immediately and uses the component’s DestroyRef to unsubscribe on destruction. This also cancels any pending HTTP request. See the cancellation test in [exercise.spec.ts](exercise.spec.ts).
- What happens if two views subscribe to the same HTTP observable?
- Why can’t an empty initial list distinguish loading from an empty response? Compare [angular-02](../02-request-states/).
