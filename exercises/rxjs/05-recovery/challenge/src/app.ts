import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, Observable } from "rxjs";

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
  // TODO A flaky lookup must not leave a blank panel. Retry a failed factory twice before returning Offline. Stop on first success and call a permanently failing factory exactly three times.
  lookup(factory: () => Observable<string>) {
    return of("Pending");
  }
}
