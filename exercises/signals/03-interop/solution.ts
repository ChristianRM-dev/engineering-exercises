// Create both bridges once in an injection context. switchMap drops stale responses and Angular owns teardown.
import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { toSignal, toObservable } from "@angular/core/rxjs-interop";
import { of, delay, switchMap } from "rxjs";

@Component({
  selector: "signals-03-solution",
  imports: [],
  template: `<h1>Bridge search state</h1>
    <input #q (input)="query.set(q.value)" />{{ result() }}`,
})
export class Exercise {
  query = signal("");
  result = toSignal(
    toObservable(this.query).pipe(
      switchMap((q) => of(q.toUpperCase()).pipe(delay(50))),
    ),
    { initialValue: "" },
  );
}
