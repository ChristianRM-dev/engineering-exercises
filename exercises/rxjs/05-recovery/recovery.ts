import { Component, signal } from "@angular/core";
import { catchError, defer, Observable, of, retry } from "rxjs";

@Component({
  selector: "rxjs-05-review",
  templateUrl: "./recovery.html",
  styleUrl: "./recovery.css",
})
export class Exercise {
  log = signal("");
  run() {
    this.log.set("");
    this.lookup(() => {
      throw Error();
    }).subscribe((x) => this.log.set(x));
  }
  lookup(factory: () => Observable<string>) {
    return defer(factory).pipe(
      // Each retry calls the factory again, for up to three attempts.
      retry(2),
      catchError(() => of("Offline")),
    );
  }
}
