import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, catchError, retry, defer, Observable } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Recover an order lookup</h1>
    <button (click)="run()">Run</button>
    <pre>{{ log() }}</pre>`,
})
export class App {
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
