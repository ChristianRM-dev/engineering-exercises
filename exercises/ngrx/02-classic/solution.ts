// A pure reducer enforces the lower bound for every caller. The selector decouples the view from the feature key.
import { Component } from "@angular/core";
import { inject } from "@angular/core";
import {
  Store,
  provideState,
  createAction,
  createReducer,
  on,
  createSelector,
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
export const providers = [provideState("tickets", reducer)];
@Component({
  selector: "ngrx-02-solution",
  imports: [],
  template: `<h1>Store ticket counts</h1>
    <button (click)="open()">Open</button
    ><button (click)="resolve()">Resolve</button>{{ count() }}`,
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
