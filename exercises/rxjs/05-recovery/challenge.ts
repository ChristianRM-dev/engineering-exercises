import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, Observable } from "rxjs";

@Component({
  selector: "rxjs-05-challenge",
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
  // TODO A flaky lookup must not leave a blank panel. Retry a failed factory twice before returning Offline. Stop on first success and call a permanently failing factory exactly three times.
  lookup(factory: () => Observable<string>) {
    return of("Pending");
  }
}
