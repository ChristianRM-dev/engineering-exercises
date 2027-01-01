# Search and paginate users

## Overview

Compare local filtering in [angular-03](../03-catalog/) with a directory that fetches one page at a time.

## Metadata

- Category — angular
- ID — angular-11
- Priority — P0
- Difficulty — Medium
- Exercise type — Implementation
- Estimated time — Standard (15–25 min)

## Review

- Search for name 1 and inspect the request in the Network tab. MockAPI filters by name and returns five users per page.
- Keep the submitted filter while paging. Submit a blank search to clear it and return to page one.

## Files

- [Implementation](paged-directory.ts)
- [Service](services/directory.service.ts)
- [Template](paged-directory.html)
- [Styles](paged-directory.css)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

- Why filter before pagination? Filtering a single page can hide matches on other pages.
- Can a full page be the last one? Yes. Without a total count or a next-page link, an exact multiple of five can lead to one empty page. Previous still works.
- How would you cancel stale requests if searches ran on every keystroke?
