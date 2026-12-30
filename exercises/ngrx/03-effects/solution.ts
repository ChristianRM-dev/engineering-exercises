// Catch errors inside switchMap so the outer action subscription stays alive.
import { Component } from "@angular/core";
import { inject, Injectable } from "@angular/core";
import { HttpClient, provideHttpClient } from "@angular/common/http";
import { of, map, switchMap, catchError } from "rxjs";
import {
  Store,
  provideState,
  createAction,
  createReducer,
  on,
  props,
} from "@ngrx/store";
import { provideEffects, createEffect, Actions, ofType } from "@ngrx/effects";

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
export class Lookup {
  request = createEffect(() => {
    const actions = inject(Actions),
      http = inject(HttpClient);
    return actions.pipe(
      ofType(load),
      switchMap(() =>
        http.get<string[]>("/names.json").pipe(
          map((names) => success({ names })),
          catchError(() => of(failure())),
        ),
      ),
    );
  });
}
export const providers = [
  provideHttpClient(),
  provideState("status", reducer),
  provideEffects(Lookup),
];
@Component({
  selector: "ngrx-03-solution",
  imports: [],
  template: `<h1>Load users with Effects</h1>
    <button (click)="load()">Load</button>{{ status() }}`,
})
export class Exercise {
  store = inject(Store<{ status: string }>);
  status = this.store.selectSignal((s) => s.status);
  load() {
    this.store.dispatch(load());
  }
}
