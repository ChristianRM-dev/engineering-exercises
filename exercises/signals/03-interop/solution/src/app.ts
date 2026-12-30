import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { toSignal, toObservable } from "@angular/core/rxjs-interop";
import { of, delay, switchMap } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Bridge search state</h1>
    <input #q (input)="query.set(q.value)" />{{ result() }}`,
})
export class App {
  query = signal("");
  result = toSignal(
    toObservable(this.query).pipe(
      switchMap((q) => of(q.toUpperCase()).pipe(delay(50))),
    ),
    { initialValue: "" },
  );
}
