# Engineering exercises

40 independent interview exercises for mid-level and senior frontend engineers. Start with the problem brief, set a timer and open only the challenge. Explain your trade-offs before checking the solution.

## One workspace

For a direct import, run `node scripts/open-stackblitz.mjs` in a local clone, open `Open-StackBlitz.html` and click the button. This sends a snapshot of the exercise source to StackBlitz. Fork it to save edits.

[Try the GitHub importer](https://stackblitz.com/github/ChristianRM-dev/engineering-exercises/tree/stackblitz?file=exercises/angular/01-fetch-and-render/challenge/src/app.ts)

Choose a topic and an exercise in the preview, then switch between Challenge and Solution. Open the source path shown above the preview in the editor. Changing exercises resets the running example. Starter previews may show only a heading until you implement the TODO.

To run the same workspace locally, run `npm ci` and `npm start` at the repository root. Visit http://localhost:4200. The root build imports each original app on demand. The federation preview uses a local tile. For real network failures or federation configuration use the standalone projects.

## Run one project

Use Node 24.21.0 LTS and npm. From the repository root run

```sh
cd exercises/angular/01-fetch-and-render/challenge
npm ci
npm start
```

Visit http://localhost:4200. Stop with Ctrl+C. In the same directory run `npm run check`, `npm test` or `npm run build`. Starter tests may fail by design. Replace `challenge` with `solution` to compare. JavaScript and TypeScript exercises open in a small Angular runner. Edit src/work.js or src/work.ts.

### Optional Docker environment

Run one selection at a time from the root. The container installs dependencies on startup in a named volume. Source changes are bind-mounted and polled. No host npm installation is required.

```sh
export LAB=exercises/angular/01-fetch-and-render/solution
docker compose up --build
# In another terminal at the repository root
docker compose down
# In the terminal with LAB exported
docker compose run --rm lab npm test
docker compose run --rm lab npm run build
docker compose run --rm lab npm run check
```

Federation labs also use port 4201. Use localhost for both origins.

## Catalog

Priority is an editorial estimate. P0 covers broadly useful topics, P1 targets experienced developers and P2 is reserved for specialist tasks. IDs stay fixed as practice order changes. Select an exercise name for the full brief.

| ID | Exercise | Category | Priority | Difficulty | Time | Challenge | Solution |
|---|---|---|---|---|---|---|---|
| angular-01 | [Fetch the team directory](exercises/angular/01-fetch-and-render/) | angular | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/angular/01-fetch-and-render/challenge/) | [Solution](exercises/angular/01-fetch-and-render/solution/) |
| angular-06 | [Select a task](exercises/angular/06-components/) | angular | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/angular/06-components/challenge/) | [Solution](exercises/angular/06-components/solution/) |
| angular-02 | [Directory request states](exercises/angular/02-request-states/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/02-request-states/challenge/) | [Solution](exercises/angular/02-request-states/solution/) |
| angular-03 | [Filter inventory](exercises/angular/03-catalog/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/03-catalog/challenge/) | [Solution](exercises/angular/03-catalog/solution/) |
| angular-04 | [Validate an invitation](exercises/angular/04-registration/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/04-registration/challenge/) | [Solution](exercises/angular/04-registration/solution/) |
| angular-05 | [Task CRUD](exercises/angular/05-tasks/) | angular | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/05-tasks/challenge/) | [Solution](exercises/angular/05-tasks/solution/) |
| angular-07 | [Repair an OnPush badge](exercises/angular/07-onpush/) | angular | P1 | Easy | Quick (5–10 min) | [Challenge](exercises/angular/07-onpush/challenge/) | [Solution](exercises/angular/07-onpush/solution/) |
| angular-08 | [Mark internal requests](exercises/angular/08-interceptor/) | angular | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/08-interceptor/challenge/) | [Solution](exercises/angular/08-interceptor/solution/) |
| angular-09 | [Protect lazy reports](exercises/angular/09-routes/) | angular | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/angular/09-routes/challenge/) | [Solution](exercises/angular/09-routes/solution/) |
| angular-10 | [Build a score control](exercises/angular/10-control/) | angular | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/angular/10-control/challenge/) | [Solution](exercises/angular/10-control/solution/) |
| rxjs-01 | [Debounce product search](exercises/rxjs/01-search/) | rxjs | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/01-search/challenge/) | [Solution](exercises/rxjs/01-search/solution/) |
| rxjs-02 | [Combine dashboard requests](exercises/rxjs/02-dashboard/) | rxjs | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/02-dashboard/challenge/) | [Solution](exercises/rxjs/02-dashboard/solution/) |
| rxjs-03 | [Choose a flattening operator](exercises/rxjs/03-concurrency/) | rxjs | P0 | Hard | Advanced (30–45 min) | [Challenge](exercises/rxjs/03-concurrency/challenge/) | [Solution](exercises/rxjs/03-concurrency/solution/) |
| rxjs-04 | [Stop polling on destroy](exercises/rxjs/04-cleanup/) | rxjs | P1 | Easy | Quick (5–10 min) | [Challenge](exercises/rxjs/04-cleanup/challenge/) | [Solution](exercises/rxjs/04-cleanup/solution/) |
| rxjs-05 | [Recover an order lookup](exercises/rxjs/05-recovery/) | rxjs | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/05-recovery/challenge/) | [Solution](exercises/rxjs/05-recovery/solution/) |
| rxjs-06 | [Share directory requests](exercises/rxjs/06-cache/) | rxjs | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/rxjs/06-cache/challenge/) | [Solution](exercises/rxjs/06-cache/solution/) |
| signals-01 | [Stock counter](exercises/signals/01-stock/) | signals | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/signals/01-stock/challenge/) | [Solution](exercises/signals/01-stock/solution/) |
| signals-02 | [Cart totals](exercises/signals/02-cart/) | signals | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/signals/02-cart/challenge/) | [Solution](exercises/signals/02-cart/solution/) |
| signals-03 | [Bridge search state](exercises/signals/03-interop/) | signals | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/signals/03-interop/challenge/) | [Solution](exercises/signals/03-interop/solution/) |
| signals-04 | [Repair stale totals](exercises/signals/04-stale/) | signals | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/signals/04-stale/challenge/) | [Solution](exercises/signals/04-stale/solution/) |
| ngrx-01 | [SignalStore order queue](exercises/ngrx/01-signal-store/) | ngrx | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/ngrx/01-signal-store/challenge/) | [Solution](exercises/ngrx/01-signal-store/solution/) |
| ngrx-02 | [Store ticket counts](exercises/ngrx/02-classic/) | ngrx | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/ngrx/02-classic/challenge/) | [Solution](exercises/ngrx/02-classic/solution/) |
| ngrx-03 | [Load users with Effects](exercises/ngrx/03-effects/) | ngrx | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/ngrx/03-effects/challenge/) | [Solution](exercises/ngrx/03-effects/solution/) |
| ngrx-04 | [Normalize stock items](exercises/ngrx/04-entities/) | ngrx | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/ngrx/04-entities/challenge/) | [Solution](exercises/ngrx/04-entities/solution/) |
| typescript-01 | [Generic first match](exercises/typescript/01-first/) | typescript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/typescript/01-first/challenge/) | [Solution](exercises/typescript/01-first/solution/) |
| typescript-02 | [Validate user payloads](exercises/typescript/02-guard/) | typescript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/typescript/02-guard/challenge/) | [Solution](exercises/typescript/02-guard/solution/) |
| typescript-03 | [Model report states](exercises/typescript/03-states/) | typescript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/03-states/challenge/) | [Solution](exercises/typescript/03-states/solution/) |
| typescript-04 | [Product update contracts](exercises/typescript/04-patch/) | typescript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/04-patch/challenge/) | [Solution](exercises/typescript/04-patch/solution/) |
| typescript-05 | [Type an API client](exercises/typescript/05-client/) | typescript | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/05-client/challenge/) | [Solution](exercises/typescript/05-client/solution/) |
| typescript-06 | [Project a table column](exercises/typescript/06-pluck/) | typescript | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/typescript/06-pluck/challenge/) | [Solution](exercises/typescript/06-pluck/solution/) |
| javascript-01 | [Group paid orders](exercises/javascript/01-orders/) | javascript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/javascript/01-orders/challenge/) | [Solution](exercises/javascript/01-orders/solution/) |
| javascript-03 | [Predict event order](exercises/javascript/03-event-loop/) | javascript | P0 | Easy | Quick (5–10 min) | [Challenge](exercises/javascript/03-event-loop/challenge/) | [Solution](exercises/javascript/03-event-loop/solution/) |
| javascript-02 | [Debounce autosave](exercises/javascript/02-debounce/) | javascript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/javascript/02-debounce/challenge/) | [Solution](exercises/javascript/02-debounce/solution/) |
| javascript-04 | [Partial dashboard failures](exercises/javascript/04-resources/) | javascript | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/javascript/04-resources/challenge/) | [Solution](exercises/javascript/04-resources/solution/) |
| javascript-05 | [Fix a leaking profile edit](exercises/javascript/05-references/) | javascript | P1 | Easy | Quick (5–10 min) | [Challenge](exercises/javascript/05-references/challenge/) | [Solution](exercises/javascript/05-references/solution/) |
| javascript-06 | [Build a notification channel](exercises/javascript/06-emitter/) | javascript | P1 | Medium | Standard (15–25 min) | [Challenge](exercises/javascript/06-emitter/challenge/) | [Solution](exercises/javascript/06-emitter/solution/) |
| testing-01 | [Test the directory](exercises/testing/01-directory/) | testing | P0 | Medium | Standard (15–25 min) | [Challenge](exercises/testing/01-directory/challenge/) | [Solution](exercises/testing/01-directory/solution/) |
| testing-02 | [Test overlapping jobs](exercises/testing/02-marble/) | testing | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/testing/02-marble/challenge/) | [Solution](exercises/testing/02-marble/solution/) |
| micro-frontends-01 | [Federate an inventory tile](exercises/micro-frontends/01-shell/) | micro-frontends | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/micro-frontends/01-shell/challenge/) | [Solution](exercises/micro-frontends/01-shell/solution/) |
| micro-frontends-02 | [Recover a remote selection](exercises/micro-frontends/02-events/) | micro-frontends | P1 | Hard | Advanced (30–45 min) | [Challenge](exercises/micro-frontends/02-events/challenge/) | [Solution](exercises/micro-frontends/02-events/solution/) |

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

- Run `node scripts/validate.mjs` from the root for isolated installs, type checks, both builds and solution tests. Allow disk space for 80 installs. Append a category such as `rxjs` to limit execution. Use `node scripts/validate.mjs docs` for structural checks only.
- Scaffold with `node scripts/new.mjs angular 11-example`. Fill in the brief, both projects, tests and index. See [authoring notes](docs/authoring.md).
