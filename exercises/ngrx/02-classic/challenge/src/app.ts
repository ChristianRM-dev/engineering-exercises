import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { Store, provideStore, createReducer } from "@ngrx/store";

const reducer = createReducer(0);
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [provideStore({ tickets: reducer })];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Store ticket counts</h1>
    <button (click)="open()">Open</button
    ><button (click)="resolve()">Resolve</button>{{ count() }}`,
})
export class App {
  // TODO Support tracks unresolved tickets globally. Define open and resolve actions, a pure reducer and a memoized count selector. Open twice and resolve three times. Count stops at zero.
  count = signal(0);
  open() {}
  resolve() {}
}
