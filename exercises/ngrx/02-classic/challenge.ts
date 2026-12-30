import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { Store, provideState, createReducer } from "@ngrx/store";

const reducer = createReducer(0);
export const providers = [provideState("draftTickets", reducer)];
@Component({
  selector: "ngrx-02-challenge",
  imports: [],
  template: `<h1>Store ticket counts</h1>
    <button (click)="open()">Open</button
    ><button (click)="resolve()">Resolve</button>{{ count() }}`,
})
export class Exercise {
  // TODO Support tracks unresolved tickets globally. Define open and resolve actions, a pure reducer and a memoized count selector. Open twice and resolve three times. Count stops at zero.
  count = signal(0);
  open() {}
  resolve() {}
}
