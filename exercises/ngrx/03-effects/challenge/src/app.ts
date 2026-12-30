import { Component } from "@angular/core";
import { inject, Injectable, effect } from "@angular/core";
import { provideHttpClient } from "@angular/common/http";
import { retry } from "rxjs";
import {
  Store,
  provideStore,
  createAction,
  createReducer,
  on,
  props,
} from "@ngrx/store";
import { provideEffects } from "@ngrx/effects";

const load = createAction("[Users] Load"),
  success = createAction("[Users] Success", props<{ names: string[] }>()),
  failure = createAction("[Users] Failure");
const reducer = createReducer(
  "Idle",
  on(load, () => "Loading"),
  on(success, (_, a) => a.names.join(", ")),
  on(failure, () => "Offline"),
);
@Injectable()
export class Lookup {}
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [
  provideHttpClient(),
  provideStore({ status: reducer }),
  provideEffects(Lookup),
];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Load users with Effects</h1>
    <button (click)="load()">Load</button>{{ status() }}`,
})
export class App {
  // TODO A shared team panel must recover from outages. Handle load actions with an effect and dispatch success or failure for /names.json. Show Loading immediately, Offline on failure and Ada after a successful retry.
  store = inject(Store<{ status: string }>);
  status = this.store.selectSignal((s) => s.status);
  load() {
    this.store.dispatch(load());
  }
}
