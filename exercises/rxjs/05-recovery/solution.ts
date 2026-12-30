// defer creates fresh work on each subscription. Limit retries to safe operations and add backoff for production.
import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, catchError, retry, defer, Observable } from "rxjs";

@Component({
  selector: "rxjs-05-solution",
  imports: [],
  template: `<h1>Recover an order lookup</h1>
    <button (click)="run()">Run</button>
    <pre>{{ log() }}</pre>`,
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
      retry(2),
      catchError(() => of("Offline")),
    );
  }
}
