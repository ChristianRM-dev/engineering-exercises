// A pure reducer enforces the lower bound for every caller. The selector decouples the view from the feature key.
import { Component, inject } from "@angular/core";
import {
  Store,
  createAction,
  createReducer,
  createSelector,
  on,
  provideState,
} from "@ngrx/store";

const open = createAction("[Tickets] Open"),
  resolve = createAction("[Tickets] Resolve");
const reducer = createReducer(
  0,
  on(open, (n) => n + 1),
  on(resolve, (n) => Math.max(0, n - 1)),
);
const count = createSelector(
  (state: { tickets: number }) => state.tickets,
  (n) => n,
);
export const routeProviders = [provideState("tickets", reducer)];
@Component({
  selector: "ngrx-02-review",
  templateUrl: "./classic.html",
  styleUrl: "./classic.css",
})
export class Exercise {
  store = inject(Store);
  count = this.store.selectSignal(count);
  open() {
    this.store.dispatch(open());
  }
  resolve() {
    this.store.dispatch(resolve());
  }
}
