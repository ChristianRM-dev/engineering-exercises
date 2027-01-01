# Engineering exercises

Review 41 frontend examples in one Angular 20 application. Choose a topic and exercise in the preview. The path above the example points to its implementation.

## Run the app

Use Node 24.21.0 and npm at the repository root.

```sh
npm ci
npm start
```

Visit http://localhost:4200. Use Ctrl+C to stop. For Docker use `docker compose up --build` and `docker compose down`.

## StackBlitz

[Open the workspace from GitHub](https://stackblitz.com/github/ChristianRM-dev/engineering-exercises?file=exercises/angular/01-fetch-and-render/fetch-and-render.ts)

If GitHub import stalls, generate a direct launcher with `node scripts/open-stackblitz.mjs` in a local clone. Open `Open-StackBlitz.html` and click the button. Fork the imported snapshot to save edits.

## Where to work

Folder numbers and menu positions follow the study order within each topic. Route IDs stay fixed for bookmarks. For example, `angular-05` opens `06-tasks`.

Each component has separate TypeScript, HTML and CSS files. Shared defaults live in `src/styles.css`. Look in the exercise's `services/` folder for its data access code. Language examples export a demo for the Run button.

`npm start` runs Angular on port 4200. HTTP examples use [MockAPI](https://mockapi.io/) directly. Changes in [angular-05](exercises/angular/06-tasks/) persist online and are visible to everyone. Only use sample data. Tests use Angular’s HTTP testing backend and never write to the live API.

## Catalog


Priority is an editorial estimate. P0 covers broadly useful topics, P1 targets experienced developers and P2 is reserved for specialist tasks. IDs stay fixed as practice order changes. Select an exercise name for the full brief.

| ID | Exercise | Category | Priority | Difficulty | Time | Code | Tests |
|---|---|---|---|---|---|---|---|
| angular-01 | [Fetch the team directory](exercises/angular/01-fetch-and-render/) | angular | P0 | Easy | Quick (5–10 min) | [Code](exercises/angular/01-fetch-and-render/fetch-and-render.ts) | [Tests](exercises/angular/01-fetch-and-render/exercise.spec.ts) |
| angular-02 | [HTTP request states (advanced)](exercises/angular/02-request-states/) | angular | P0 | Medium | Standard (15–25 min) | [Code](exercises/angular/02-request-states/request-states.ts) | [Tests](exercises/angular/02-request-states/exercise.spec.ts) |
| angular-11 | [Search and paginate users](exercises/angular/03-paged-directory/) | angular | P0 | Medium | Standard (15–25 min) | [Code](exercises/angular/03-paged-directory/paged-directory.ts) | [Tests](exercises/angular/03-paged-directory/exercise.spec.ts) |
| angular-06 | [Select a task](exercises/angular/04-components/) | angular | P0 | Easy | Quick (5–10 min) | [Code](exercises/angular/04-components/components.ts) | [Tests](exercises/angular/04-components/exercise.spec.ts) |
| angular-03 | [Filter inventory](exercises/angular/05-catalog/) | angular | P0 | Medium | Standard (15–25 min) | [Code](exercises/angular/05-catalog/catalog.ts) | [Tests](exercises/angular/05-catalog/exercise.spec.ts) |
| angular-05 | [Task CRUD with Reactive Forms](exercises/angular/06-tasks/) | angular | P0 | Medium | Standard (15–25 min) | [Code](exercises/angular/06-tasks/tasks.ts) | [Tests](exercises/angular/06-tasks/exercise.spec.ts) |
| angular-07 | [Repair an OnPush badge](exercises/angular/07-onpush/) | angular | P1 | Easy | Quick (5–10 min) | [Code](exercises/angular/07-onpush/onpush.ts) | [Tests](exercises/angular/07-onpush/exercise.spec.ts) |
| angular-08 | [Mark internal requests](exercises/angular/08-interceptor/) | angular | P1 | Medium | Standard (15–25 min) | [Code](exercises/angular/08-interceptor/interceptor.ts) | [Tests](exercises/angular/08-interceptor/exercise.spec.ts) |
| angular-09 | [Protect lazy reports](exercises/angular/09-routes/) | angular | P1 | Medium | Standard (15–25 min) | [Code](exercises/angular/09-routes/routes.ts) | [Tests](exercises/angular/09-routes/exercise.spec.ts) |
| angular-10 | [Build a score control](exercises/angular/10-control/) | angular | P1 | Hard | Advanced (30–45 min) | [Code](exercises/angular/10-control/control.ts) | [Tests](exercises/angular/10-control/exercise.spec.ts) |
| angular-04 | [Validate an invitation](exercises/angular/11-registration/) | angular | P1 | Easy | Quick (5–10 min) | [Code](exercises/angular/11-registration/registration.ts) | [Tests](exercises/angular/11-registration/exercise.spec.ts) |
| rxjs-01 | [Debounce product search](exercises/rxjs/01-search/) | rxjs | P0 | Medium | Standard (15–25 min) | [Code](exercises/rxjs/01-search/search.ts) | [Tests](exercises/rxjs/01-search/exercise.spec.ts) |
| rxjs-02 | [Combine dashboard requests](exercises/rxjs/02-dashboard/) | rxjs | P0 | Medium | Standard (15–25 min) | [Code](exercises/rxjs/02-dashboard/dashboard.ts) | [Tests](exercises/rxjs/02-dashboard/exercise.spec.ts) |
| rxjs-03 | [Choose a flattening operator](exercises/rxjs/03-concurrency/) | rxjs | P0 | Hard | Advanced (30–45 min) | [Code](exercises/rxjs/03-concurrency/concurrency.ts) | [Tests](exercises/rxjs/03-concurrency/exercise.spec.ts) |
| rxjs-04 | [Stop polling on destroy](exercises/rxjs/04-cleanup/) | rxjs | P1 | Easy | Quick (5–10 min) | [Code](exercises/rxjs/04-cleanup/cleanup.ts) | [Tests](exercises/rxjs/04-cleanup/exercise.spec.ts) |
| rxjs-05 | [Recover an order lookup](exercises/rxjs/05-recovery/) | rxjs | P1 | Medium | Standard (15–25 min) | [Code](exercises/rxjs/05-recovery/recovery.ts) | [Tests](exercises/rxjs/05-recovery/exercise.spec.ts) |
| rxjs-06 | [Share directory requests](exercises/rxjs/06-cache/) | rxjs | P1 | Medium | Standard (15–25 min) | [Code](exercises/rxjs/06-cache/cache.ts) | [Tests](exercises/rxjs/06-cache/exercise.spec.ts) |
| signals-01 | [Stock counter](exercises/signals/01-stock/) | signals | P0 | Easy | Quick (5–10 min) | [Code](exercises/signals/01-stock/stock.ts) | [Tests](exercises/signals/01-stock/exercise.spec.ts) |
| signals-02 | [Cart totals](exercises/signals/02-cart/) | signals | P0 | Medium | Standard (15–25 min) | [Code](exercises/signals/02-cart/cart.ts) | [Tests](exercises/signals/02-cart/exercise.spec.ts) |
| signals-03 | [Bridge search state](exercises/signals/03-interop/) | signals | P0 | Medium | Standard (15–25 min) | [Code](exercises/signals/03-interop/interop.ts) | [Tests](exercises/signals/03-interop/exercise.spec.ts) |
| signals-04 | [Repair stale totals](exercises/signals/04-stale/) | signals | P1 | Medium | Standard (15–25 min) | [Code](exercises/signals/04-stale/stale.ts) | [Tests](exercises/signals/04-stale/exercise.spec.ts) |
| ngrx-01 | [SignalStore order queue](exercises/ngrx/01-signal-store/) | ngrx | P0 | Medium | Standard (15–25 min) | [Code](exercises/ngrx/01-signal-store/signal-store.ts) | [Tests](exercises/ngrx/01-signal-store/exercise.spec.ts) |
| ngrx-02 | [Store ticket counts](exercises/ngrx/02-classic/) | ngrx | P0 | Medium | Standard (15–25 min) | [Code](exercises/ngrx/02-classic/classic.ts) | [Tests](exercises/ngrx/02-classic/exercise.spec.ts) |
| ngrx-03 | [Load users with Effects](exercises/ngrx/03-effects/) | ngrx | P1 | Hard | Advanced (30–45 min) | [Code](exercises/ngrx/03-effects/effects.ts) | [Tests](exercises/ngrx/03-effects/exercise.spec.ts) |
| ngrx-04 | [Normalize stock items](exercises/ngrx/04-entities/) | ngrx | P1 | Hard | Advanced (30–45 min) | [Code](exercises/ngrx/04-entities/entities.ts) | [Tests](exercises/ngrx/04-entities/exercise.spec.ts) |
| typescript-01 | [Generic first match](exercises/typescript/01-first/) | typescript | P0 | Easy | Quick (5–10 min) | [Code](exercises/typescript/01-first/first.ts) | [Tests](exercises/typescript/01-first/exercise.spec.ts) |
| typescript-02 | [Validate user payloads](exercises/typescript/02-guard/) | typescript | P0 | Easy | Quick (5–10 min) | [Code](exercises/typescript/02-guard/guard.ts) | [Tests](exercises/typescript/02-guard/exercise.spec.ts) |
| typescript-03 | [Model report states](exercises/typescript/03-states/) | typescript | P0 | Medium | Standard (15–25 min) | [Code](exercises/typescript/03-states/states.ts) | [Tests](exercises/typescript/03-states/exercise.spec.ts) |
| typescript-04 | [Product update contracts](exercises/typescript/04-patch/) | typescript | P0 | Medium | Standard (15–25 min) | [Code](exercises/typescript/04-patch/patch.ts) | [Tests](exercises/typescript/04-patch/exercise.spec.ts) |
| typescript-05 | [Type an API client](exercises/typescript/05-client/) | typescript | P1 | Medium | Standard (15–25 min) | [Code](exercises/typescript/05-client/client.ts) | [Tests](exercises/typescript/05-client/exercise.spec.ts) |
| typescript-06 | [Project a table column](exercises/typescript/06-pluck/) | typescript | P1 | Medium | Standard (15–25 min) | [Code](exercises/typescript/06-pluck/pluck.ts) | [Tests](exercises/typescript/06-pluck/exercise.spec.ts) |
| javascript-01 | [Group paid orders](exercises/javascript/01-orders/) | javascript | P0 | Easy | Quick (5–10 min) | [Code](exercises/javascript/01-orders/orders.js) | [Tests](exercises/javascript/01-orders/exercise.spec.ts) |
| javascript-03 | [Predict event order](exercises/javascript/02-event-loop/) | javascript | P0 | Easy | Quick (5–10 min) | [Code](exercises/javascript/02-event-loop/event-loop.js) | [Tests](exercises/javascript/02-event-loop/exercise.spec.ts) |
| javascript-02 | [Debounce autosave](exercises/javascript/03-debounce/) | javascript | P0 | Medium | Standard (15–25 min) | [Code](exercises/javascript/03-debounce/debounce.js) | [Tests](exercises/javascript/03-debounce/exercise.spec.ts) |
| javascript-04 | [Partial dashboard failures](exercises/javascript/04-resources/) | javascript | P0 | Medium | Standard (15–25 min) | [Code](exercises/javascript/04-resources/resources.js) | [Tests](exercises/javascript/04-resources/exercise.spec.ts) |
| javascript-05 | [Fix a leaking profile edit](exercises/javascript/05-references/) | javascript | P1 | Easy | Quick (5–10 min) | [Code](exercises/javascript/05-references/references.js) | [Tests](exercises/javascript/05-references/exercise.spec.ts) |
| javascript-06 | [Build a notification channel](exercises/javascript/06-emitter/) | javascript | P1 | Medium | Standard (15–25 min) | [Code](exercises/javascript/06-emitter/emitter.js) | [Tests](exercises/javascript/06-emitter/exercise.spec.ts) |
| testing-01 | [Test the directory](exercises/testing/01-directory/) | testing | P0 | Medium | Standard (15–25 min) | [Code](exercises/testing/01-directory/directory.ts) | [Tests](exercises/testing/01-directory/exercise.spec.ts) |
| testing-02 | [Test overlapping jobs](exercises/testing/02-marble/) | testing | P1 | Hard | Advanced (30–45 min) | [Code](exercises/testing/02-marble/marble.ts) | [Tests](exercises/testing/02-marble/exercise.spec.ts) |
| micro-frontends-01 | [Federate an inventory tile](exercises/micro-frontends/01-shell/) | micro-frontends | P1 | Hard | Advanced (30–45 min) | [Code](exercises/micro-frontends/01-shell/shell.ts) | [Tests](exercises/micro-frontends/01-shell/exercise.spec.ts) |
| micro-frontends-02 | [Recover a remote selection](exercises/micro-frontends/02-events/) | micro-frontends | P1 | Hard | Advanced (30–45 min) | [Code](exercises/micro-frontends/02-events/events.ts) | [Tests](exercises/micro-frontends/02-events/exercise.spec.ts) |

## Recommended practice order

- [ ] [javascript-01 · Group paid orders](exercises/javascript/01-orders/)
- [ ] [javascript-03 · Predict event order](exercises/javascript/02-event-loop/)
- [ ] [typescript-01 · Generic first match](exercises/typescript/01-first/)
- [ ] [typescript-02 · Validate user payloads](exercises/typescript/02-guard/)
- [ ] [angular-01 · Fetch the team directory](exercises/angular/01-fetch-and-render/)
- [ ] [angular-02 · HTTP request states (advanced)](exercises/angular/02-request-states/)
- [ ] [angular-11 · Search and paginate users](exercises/angular/03-paged-directory/)
- [ ] [angular-06 · Select a task](exercises/angular/04-components/)
- [ ] [signals-01 · Stock counter](exercises/signals/01-stock/)
- [ ] [javascript-02 · Debounce autosave](exercises/javascript/03-debounce/)
- [ ] [javascript-04 · Partial dashboard failures](exercises/javascript/04-resources/)
- [ ] [typescript-03 · Model report states](exercises/typescript/03-states/)
- [ ] [typescript-04 · Product update contracts](exercises/typescript/04-patch/)
- [ ] [angular-03 · Filter inventory](exercises/angular/05-catalog/)
- [ ] [angular-05 · Task CRUD with Reactive Forms](exercises/angular/06-tasks/)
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
- [ ] [angular-04 · Validate an invitation](exercises/angular/11-registration/)
- [ ] [ngrx-03 · Load users with Effects](exercises/ngrx/03-effects/)
- [ ] [ngrx-04 · Normalize stock items](exercises/ngrx/04-entities/)
- [ ] [testing-02 · Test overlapping jobs](exercises/testing/02-marble/)
- [ ] [micro-frontends-01 · Federate an inventory tile](exercises/micro-frontends/01-shell/)
- [ ] [micro-frontends-02 · Recover a remote selection](exercises/micro-frontends/02-events/)

## Senior Angular practice path

Work through each row in order. Finish by discussing failure modes and how you would test them.

- [ ] **Angular fundamentals** — [angular-01](exercises/angular/01-fetch-and-render/), [angular-02](exercises/angular/02-request-states/), [angular-11](exercises/angular/03-paged-directory/), [angular-06](exercises/angular/04-components/), [angular-05](exercises/angular/06-tasks/), [testing-01](exercises/testing/01-directory/), [angular-04](exercises/angular/11-registration/) (optional)
- [ ] **RxJS** — [rxjs-01](exercises/rxjs/01-search/), [rxjs-02](exercises/rxjs/02-dashboard/), [rxjs-03](exercises/rxjs/03-concurrency/), [rxjs-06](exercises/rxjs/06-cache/), [testing-02](exercises/testing/02-marble/)
- [ ] **Signals** — [signals-01](exercises/signals/01-stock/), [signals-02](exercises/signals/02-cart/), [signals-03](exercises/signals/03-interop/)
- [ ] **NgRx** — [ngrx-01](exercises/ngrx/01-signal-store/), [ngrx-02](exercises/ngrx/02-classic/), [ngrx-03](exercises/ngrx/03-effects/), [ngrx-04](exercises/ngrx/04-entities/)
- [ ] **Production debugging** — [angular-07](exercises/angular/07-onpush/), [signals-04](exercises/signals/04-stale/), [rxjs-04](exercises/rxjs/04-cleanup/), [rxjs-05](exercises/rxjs/05-recovery/), [angular-08](exercises/angular/08-interceptor/), [angular-09](exercises/angular/09-routes/), [angular-10](exercises/angular/10-control/)
- [ ] **Micro-frontends** — [micro-frontends-01](exercises/micro-frontends/01-shell/), [micro-frontends-02](exercises/micro-frontends/02-events/)

## Maintenance

- `npm test` runs the exercise tests and shared navigation test. Filter with `npm test -- --include=exercises/angular/01-fetch-and-render/exercise.spec.ts`.
- `npm run validate` checks the catalog, types, build and tests.
- Scaffold an Angular component exercise with `node scripts/new.mjs angular 11-example`. See [authoring notes](docs/authoring.md).
