# Recover an order lookup

## Overview

A flaky lookup must not leave a blank panel.

## Metadata

- Category — rxjs
- ID — rxjs-05
- Priority — P1
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Retry a failed factory twice before returning Offline.
- Stop on first success and call a permanently failing factory exactly three times.

## Files

- [Implementation](recovery.ts)
- [Tests](exercise.spec.ts)
- [Template](recovery.html)
- [Styles](recovery.css)

## Follow-up Interview Questions

- Which HTTP failures should bypass retries?
- How would you prevent synchronized retries across clients?
