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
  // Angular tears down this subscription with the component.
  result = toSignal(
    // Run the query through RxJS and expose the latest result as a signal.
    toObservable(this.query).pipe(
      switchMap((q) => of(q.toUpperCase()).pipe(delay(50))),
    ),
    { initialValue: "" },
  );
}
