// Create both bridges once in an injection context. switchMap drops stale responses and Angular owns teardown.
import { Component, signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { delay, of, switchMap } from "rxjs";

@Component({
  selector: "signals-03-review",
  templateUrl: "./interop.html",
  styleUrl: "./interop.css",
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
