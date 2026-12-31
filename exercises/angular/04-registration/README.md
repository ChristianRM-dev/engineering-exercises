# Validate an invitation

## Overview

An admin invites a colleague.

## Metadata

- Category — angular
- ID — angular-04
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Use a non-nullable reactive email control and show feedback after touch.
- Block malformed addresses. Submitting ada@example.org displays that address.

## Files

- [Implementation](registration.ts)
- [Tests](exercise.spec.ts)
- [Template](registration.html)
- [Styles](registration.css)

## Follow-up Interview Questions

- How would you avoid sending a uniqueness check on every keystroke?
- Where should server validation messages live?
