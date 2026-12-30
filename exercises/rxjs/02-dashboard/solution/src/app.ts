import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, map, forkJoin, combineLatest, Observable } from "rxjs";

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
  total(a: Observable<number>, b: Observable<number>, live: boolean) {
    return (live ? combineLatest([a, b]) : forkJoin([a, b])).pipe(
      map(([x, y]) => x + y),
    );
  }
}
