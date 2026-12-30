import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, forkJoin, combineLatest, Observable } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Combine dashboard requests</h1>
    <button (click)="run()">Run</button>
    <pre>{{ log() }}</pre>`,
})
export class App {
  log = signal("");
  run() {
    this.log.set("");
    this.total(of(1, 2), of(10), false).subscribe((x) =>
      this.log.set(String(x)),
    );
  }
  // TODO Reports need both snapshots and live totals. Use forkJoin for completed calls and combineLatest for live updates. Inputs 1,2 and 10 produce final total 12. Live changes recalculate after both emit.
  total(a: Observable<number>, b: Observable<number>, live: boolean) {
    return of("Pending");
  }
}
