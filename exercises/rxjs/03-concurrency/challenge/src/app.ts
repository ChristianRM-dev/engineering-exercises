import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, switchMap, concatMap, mergeMap, exhaustMap } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Choose a flattening operator</h1>
    <button (click)="run()">Run</button>
    <pre>{{ log() }}</pre>`,
})
export class App {
  log = signal("");
  run() {
    this.log.set("");
    this.jobs("parallel").subscribe((x) => this.log.update((v) => v + " " + x));
  }
  // TODO The same job queue serves search, uploads, saves and checkout. Map latest, parallel, ordered and ignore modes to switchMap, mergeMap, concatMap and exhaustMap. Job 1 takes 30 ms and job 2 takes 10 ms. For simultaneous 1 and 2 expect [2], [2,1], [1,2] and [1] respectively.
  jobs(mode: "latest" | "parallel" | "ordered" | "ignore") {
    return of("Pending");
  }
}
