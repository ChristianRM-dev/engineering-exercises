# Build a score control

## Overview

A review form needs a reusable score input.

## Metadata

- Category — angular
- ID — angular-10
- Priority — P1
- Difficulty — Hard
- Exercise type — Implementation
- Estimated time — Advanced (30–45 min)

## Challenge

Implement ControlValueAccessor including programmatic writes, touched and disabled state.

## Requirements

- Implement ControlValueAccessor including programmatic writes, touched and disabled state.
- Start at 2. A click emits 3, blur marks touched and disabled clicks do nothing.

## Expected Behavior

Start at 2. A click emits 3, blur marks touched and disabled clicks do nothing.

## Constraints

Use the supplied local fixtures and preserve the public API. Edit the challenge file in this folder.

## Acceptance Criteria

- [ ] Implement ControlValueAccessor including programmatic writes, touched and disabled state.
- [ ] Start at 2. A click emits 3, blur marks touched and disabled clicks do nothing.

## Hints

1. Separate model writes from user interactions in your event trace.

## Playground

From the repository root run `npm start` and select angular-10. Edit [challenge](challenge.ts) or compare the [solution](solution.ts). Run `npm test -- 10-control` for the solution tests.

## Follow-up Interview Questions

- What creates a feedback loop during form reset?
- How would this control participate in keyboard navigation?
