import { Component } from "@angular/core";
import { inject, Injectable, effect } from "@angular/core";
import { provideHttpClient } from "@angular/common/http";
import { retry } from "rxjs";
import {
  Store,
  provideState,
  createAction,
  createReducer,
  on,
  props,
} from "@ngrx/store";
import { provideEffects } from "@ngrx/effects";

const load = createAction("[Draft Users] Load"),
  success = createAction("[Draft Users] Success", props<{ names: string[] }>()),
  failure = createAction("[Draft Users] Failure");
const reducer = createReducer(
  "Idle",
  on(load, () => "Loading"),
  on(success, (_, a) => a.names.join(", ")),
  on(failure, () => "Offline"),
);
@Injectable()
export class Lookup {}
export const providers = [
  provideHttpClient(),
  provideState("draftStatus", reducer),
  provideEffects(Lookup),
];
@Component({
  selector: "ngrx-03-challenge",
  imports: [],
  template: `<h1>Load users with Effects</h1>
    <button (click)="load()">Load</button>{{ status() }}`,
})
export class Exercise {
  // TODO A shared team panel must recover from outages. Handle load actions with an effect and dispatch success or failure for /names.json. Show Loading immediately, Offline on failure and Ada after a successful retry.
  store = inject(Store<{ draftStatus: string }>);
  status = this.store.selectSignal((s) => s.draftStatus);
  load() {
    this.store.dispatch(load());
  }
}
