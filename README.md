# Engineering exercises

One Angular 20 application for 40 frontend interview exercises. Choose a topic and an exercise, then switch between Challenge and Solution. The path above the preview identifies the file to edit. Switching views keeps the navigation mounted.

## Run the app

Use Node 24.21.0 and npm at the repository root.

```sh
npm ci
npm start
```

Visit http://localhost:4200. Use Ctrl+C to stop. For Docker use `docker compose up --build` and `docker compose down`.

## StackBlitz

[Open the workspace from GitHub](https://stackblitz.com/github/ChristianRM-dev/engineering-exercises?file=exercises/angular/01-fetch-and-render/challenge.ts)

If GitHub import stalls, generate a direct launcher with `node scripts/open-stackblitz.mjs` in a local clone. Open `Open-StackBlitz.html` and click the button. Fork the imported snapshot to save edits.

## Where to work

- Open `exercises/angular/01-fetch-and-render/challenge.ts` for the first component. Its folder also contains the brief, a solution and a test.
- JavaScript and TypeScript exercises export a demo function for the shared Run button. Testing exercises share one example component and have separate test files.
- The micro-frontend exercises load local tiles. The briefs link to the earlier two-server version for real federation practice.
- Navigation lives in `src/app.ts`, routing in `src/routes.ts` and shared styles in `src/styles.scss`.

## Catalog


Priority is an editorial estimate. P0 covers broadly useful topics, P1 targets experienced developers and P2 is reserved for specialist tasks. IDs stay fixed as practice order changes. Select an exercise name for the full brief.

| ID | Exercise | Category | Priority | Difficulty | Time | Challenge | Solution |
|---|---|---|---|---|---|---|---|
| angular-01 | [Fetch the team directory](exercises/angular/01-fetch-and-render/) | angular | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/angular/01-fetch-and-render/challenge.ts) | [Solution](exercises/angular/01-fetch-and-render/solution.ts) |
| angular-06 | [Select a task](exercises/angular/06-components/) | angular | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/angular/06-components/challenge.ts) | [Solution](exercises/angular/06-components/solution.ts) |
| angular-02 | [Directory request states](exercises/angular/02-request-states/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/02-request-states/challenge.ts) | [Solution](exercises/angular/02-request-states/solution.ts) |
| angular-03 | [Filter inventory](exercises/angular/03-catalog/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/03-catalog/challenge.ts) | [Solution](exercises/angular/03-catalog/solution.ts) |
| angular-04 | [Validate an invitation](exercises/angular/04-registration/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/04-registration/challenge.ts) | [Solution](exercises/angular/04-registration/solution.ts) |
| angular-05 | [Task CRUD](exercises/angular/05-tasks/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/05-tasks/challenge.ts) | [Solution](exercises/angular/05-tasks/solution.ts) |
| angular-07 | [Repair an OnPush badge](exercises/angular/07-onpush/) | angular | P1 | Easy | Quick (5–10 min) | [Challenge](exercises/angular/07-onpush/challenge.ts) | [Solution](exercises/angular/07-onpush/solution.ts) |
| angular-08 | [Mark internal requests](exercises/angular/08-interceptor/) | angular | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/08-interceptor/challenge.ts) | [Solution](exercises/angular/08-interceptor/solution.ts) |
| angular-09 | [Protect lazy reports](exercises/angular/09-routes/) | angular | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/09-routes/challenge.ts) | [Solution](exercises/angular/09-routes/solution.ts) |
| angular-10 | [Build a score control](exercises/angular/10-control/) | angular | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/angular/10-control/challenge.ts) | [Solution](exercises/angular/10-control/solution.ts) |
| rxjs-01 | [Debounce product search](exercises/rxjs/01-search/) | rxjs | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/01-search/challenge.ts) | [Solution](exercises/rxjs/01-search/solution.ts) |
| rxjs-02 | [Combine dashboard requests](exercises/rxjs/02-dashboard/) | rxjs | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/02-dashboard/challenge.ts) | [Solution](exercises/rxjs/02-dashboard/solution.ts) |
| rxjs-03 | [Choose a flattening operator](exercises/rxjs/03-concurrency/) | rxjs | P0 | Hard | Advanced (30–45 min) | [Challenge](exercises/rxjs/03-concurrency/challenge.ts) | [Solution](exercises/rxjs/03-concurrency/solution.ts) |
| rxjs-04 | [Stop polling on destroy](exercises/rxjs/04-cleanup/) | rxjs | P1 | Easy | Quick (5–10 min) | [Challenge](exercises/rxjs/04-cleanup/challenge.ts) | [Solution](exercises/rxjs/04-cleanup/solution.ts) |
| rxjs-05 | [Recover an order lookup](exercises/rxjs/05-recovery/) | rxjs | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/05-recovery/challenge.ts) | [Solution](exercises/rxjs/05-recovery/solution.ts) |
| rxjs-06 | [Share directory requests](exercises/rxjs/06-cache/) | rxjs | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/06-cache/challenge.ts) | [Solution](exercises/rxjs/06-cache/solution.ts) |
| signals-01 | [Stock counter](exercises/signals/01-stock/) | signals | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/signals/01-stock/challenge.ts) | [Solution](exercises/signals/01-stock/solution.ts) |
| signals-02 | [Cart totals](exercises/signals/02-cart/) | signals | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/signals/02-cart/challenge.ts) | [Solution](exercises/signals/02-cart/solution.ts) |
| signals-03 | [Bridge search state](exercises/signals/03-interop/) | signals | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/signals/03-interop/challenge.ts) | [Solution](exercises/signals/03-interop/solution.ts) |
| signals-04 | [Repair stale totals](exercises/signals/04-stale/) | signals | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/signals/04-stale/challenge.ts) | [Solution](exercises/signals/04-stale/solution.ts) |
| ngrx-01 | [SignalStore order queue](exercises/ngrx/01-signal-store/) | ngrx | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/ngrx/01-signal-store/challenge.ts) | [Solution](exercises/ngrx/01-signal-store/solution.ts) |
| ngrx-02 | [Store ticket counts](exercises/ngrx/02-classic/) | ngrx | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/ngrx/02-classic/challenge.ts) | [Solution](exercises/ngrx/02-classic/solution.ts) |
| ngrx-03 | [Load users with Effects](exercises/ngrx/03-effects/) | ngrx | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/ngrx/03-effects/challenge.ts) | [Solution](exercises/ngrx/03-effects/solution.ts) |
| ngrx-04 | [Normalize stock items](exercises/ngrx/04-entities/) | ngrx | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/ngrx/04-entities/challenge.ts) | [Solution](exercises/ngrx/04-entities/solution.ts) |
| typescript-01 | [Generic first match](exercises/typescript/01-first/) | typescript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/typescript/01-first/challenge.ts) | [Solution](exercises/typescript/01-first/solution.ts) |
| typescript-02 | [Validate user payloads](exercises/typescript/02-guard/) | typescript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/typescript/02-guard/challenge.ts) | [Solution](exercises/typescript/02-guard/solution.ts) |
| typescript-03 | [Model report states](exercises/typescript/03-states/) | typescript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/03-states/challenge.ts) | [Solution](exercises/typescript/03-states/solution.ts) |
| typescript-04 | [Product update contracts](exercises/typescript/04-patch/) | typescript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/04-patch/challenge.ts) | [Solution](exercises/typescript/04-patch/solution.ts) |
| typescript-05 | [Type an API client](exercises/typescript/05-client/) | typescript | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/05-client/challenge.ts) | [Solution](exercises/typescript/05-client/solution.ts) |
| typescript-06 | [Project a table column](exercises/typescript/06-pluck/) | typescript | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/06-pluck/challenge.ts) | [Solution](exercises/typescript/06-pluck/solution.ts) |
| javascript-01 | [Group paid orders](exercises/javascript/01-orders/) | javascript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/javascript/01-orders/challenge.js) | [Solution](exercises/javascript/01-orders/solution.js) |
| javascript-03 | [Predict event order](exercises/javascript/03-event-loop/) | javascript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/javascript/03-event-loop/challenge.js) | [Solution](exercises/javascript/03-event-loop/solution.js) |
| javascript-02 | [Debounce autosave](exercises/javascript/02-debounce/) | javascript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/javascript/02-debounce/challenge.js) | [Solution](exercises/javascript/02-debounce/solution.js) |
| javascript-04 | [Partial dashboard failures](exercises/javascript/04-resources/) | javascript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/javascript/04-resources/challenge.js) | [Solution](exercises/javascript/04-resources/solution.js) |
| javascript-05 | [Fix a leaking profile edit](exercises/javascript/05-references/) | javascript | P1 | Easy | Quick (5–10 min) | [Challenge](exercises/javascript/05-references/challenge.js) | [Solution](exercises/javascript/05-references/solution.js) |
| javascript-06 | [Build a notification channel](exercises/javascript/06-emitter/) | javascript | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/javascript/06-emitter/challenge.js) | [Solution](exercises/javascript/06-emitter/solution.js) |
| testing-01 | [Test the directory](exercises/testing/01-directory/) | testing | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/testing/01-directory/challenge.spec.ts) | [Solution](exercises/testing/01-directory/solution.spec.ts) |
| testing-02 | [Test overlapping jobs](exercises/testing/02-marble/) | testing | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/testing/02-marble/challenge.spec.ts) | [Solution](exercises/testing/02-marble/solution.spec.ts) |
| micro-frontends-01 | [Federate an inventory tile](exercises/micro-frontends/01-shell/) | micro-frontends | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/micro-frontends/01-shell/challenge.ts) | [Solution](exercises/micro-frontends/01-shell/solution.ts) |
| micro-frontends-02 | [Recover a remote selection](exercises/micro-frontends/02-events/) | micro-frontends | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/micro-frontends/02-events/challenge.ts) | [Solution](exercises/micro-frontends/02-events/solution.ts) |

## Recommended practice order

- [ ] [javascript-01 · Group paid orders](exercises/javascript/01-orders/)
- [ ] [javascript-03 · Predict event order](exercises/javascript/03-event-loop/)
- [ ] [typescript-01 · Generic first match](exercises/typescript/01-first/)
- [ ] [typescript-02 · Validate user payloads](exercises/typescript/02-guard/)
- [ ] [angular-01 · Fetch the team directory](exercises/angular/01-fetch-and-render/)
- [ ] [angular-06 · Select a task](exercises/angular/06-components/)
- [ ] [signals-01 · Stock counter](exercises/signals/01-stock/)
- [ ] [javascript-02 · Debounce autosave](exercises/javascript/02-debounce/)
- [ ] [javascript-04 · Partial dashboard failures](exercises/javascript/04-resources/)
- [ ] [typescript-03 · Model report states](exercises/typescript/03-states/)
- [ ] [typescript-04 · Product update contracts](exercises/typescript/04-patch/)
- [ ] [angular-02 · Directory request states](exercises/angular/02-request-states/)
- [ ] [angular-03 · Filter inventory](exercises/angular/03-catalog/)
- [ ] [angular-04 · Validate an invitation](exercises/angular/04-registration/)
- [ ] [angular-05 · Task CRUD](exercises/angular/05-tasks/)
- [ ] [signals-02 · Cart totals](exercises/signals/02-cart/)
- [ ] [signals-03 · Bridge search state](exercises/signals/03-interop/)
- [ ] [rxjs-01 · Debounce product search](exercises/rxjs/01-search/)
- [ ] [rxjs-02 · Combine dashboard requests](exercises/rxjs/02-dashboard/)
- [ ] [ngrx-01 · SignalStore order queue](exercises/ngrx/01-signal-store/)
- [ ] [ngrx-02 · Store ticket counts](exercises/ngrx/02-classic/)
- [ ] [testing-01 · Test the directory](exercises/testing/01-directory/)
- [ ] [rxjs-03 · Choose a flattening operator](exercises/rxjs/03-concurrency/)
- [ ] [javascript-05 · Fix a leaking profile edit](exercises/javascript/05-references/)
- [ ] [angular-07 · Repair an OnPush badge](exercises/angular/07-onpush/)
- [ ] [rxjs-04 · Stop polling on destroy](exercises/rxjs/04-cleanup/)
- [ ] [javascript-06 · Build a notification channel](exercises/javascript/06-emitter/)
- [ ] [typescript-05 · Type an API client](exercises/typescript/05-client/)
- [ ] [typescript-06 · Project a table column](exercises/typescript/06-pluck/)
- [ ] [angular-08 · Mark internal requests](exercises/angular/08-interceptor/)
- [ ] [angular-09 · Protect lazy reports](exercises/angular/09-routes/)
- [ ] [signals-04 · Repair stale totals](exercises/signals/04-stale/)
- [ ] [rxjs-05 · Recover an order lookup](exercises/rxjs/05-recovery/)
- [ ] [rxjs-06 · Share directory requests](exercises/rxjs/06-cache/)
- [ ] [angular-10 · Build a score control](exercises/angular/10-control/)
- [ ] [ngrx-03 · Load users with Effects](exercises/ngrx/03-effects/)
- [ ] [ngrx-04 · Normalize stock items](exercises/ngrx/04-entities/)
- [ ] [testing-02 · Test overlapping jobs](exercises/testing/02-marble/)
- [ ] [micro-frontends-01 · Federate an inventory tile](exercises/micro-frontends/01-shell/)
- [ ] [micro-frontends-02 · Recover a remote selection](exercises/micro-frontends/02-events/)

## Senior Angular practice path

Work through each row in order. Finish by discussing failure modes and how you would test them.

- [ ] **Angular fundamentals** — [angular-01](exercises/angular/01-fetch-and-render/), [angular-02](exercises/angular/02-request-states/), [angular-06](exercises/angular/06-components/), [angular-04](exercises/angular/04-registration/), [angular-05](exercises/angular/05-tasks/), [testing-01](exercises/testing/01-directory/)
- [ ] **RxJS** — [rxjs-01](exercises/rxjs/01-search/), [rxjs-02](exercises/rxjs/02-dashboard/), [rxjs-03](exercises/rxjs/03-concurrency/), [rxjs-06](exercises/rxjs/06-cache/), [testing-02](exercises/testing/02-marble/)
- [ ] **Signals** — [signals-01](exercises/signals/01-stock/), [signals-02](exercises/signals/02-cart/), [signals-03](exercises/signals/03-interop/)
- [ ] **NgRx** — [ngrx-01](exercises/ngrx/01-signal-store/), [ngrx-02](exercises/ngrx/02-classic/), [ngrx-03](exercises/ngrx/03-effects/), [ngrx-04](exercises/ngrx/04-entities/)
- [ ] **Production debugging** — [angular-07](exercises/angular/07-onpush/), [signals-04](exercises/signals/04-stale/), [rxjs-04](exercises/rxjs/04-cleanup/), [rxjs-05](exercises/rxjs/05-recovery/), [angular-08](exercises/angular/08-interceptor/), [angular-09](exercises/angular/09-routes/), [angular-10](exercises/angular/10-control/)
- [ ] **Micro-frontends** — [micro-frontends-01](exercises/micro-frontends/01-shell/), [micro-frontends-02](exercises/micro-frontends/02-events/)

## Maintenance

- `npm test` runs the solution tests and shared navigation test. Filter with `npm test -- 01-fetch-and-render`.
- `npm run validate` checks the catalog, types, build and tests.
- Scaffold an Angular component exercise with `node scripts/new.mjs angular 11-example`. See [authoring notes](docs/authoring.md).
