// Switch discards stale work. Merge overlaps jobs. Concat queues them. Exhaust ignores additional triggers while busy.
import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, delay, switchMap, concatMap, mergeMap, exhaustMap } from "rxjs";

@Component({
  selector: "rxjs-03-solution",
  imports: [],
  template: `<h1>Choose a flattening operator</h1>
    <button (click)="run()">Run</button>
    <pre>{{ log() }}</pre>`,
})
export class Exercise {
  log = signal("");
  run() {
    this.log.set("");
    this.jobs("parallel").subscribe((x) => this.log.update((v) => v + " " + x));
  }
  jobs(mode: "latest" | "parallel" | "ordered" | "ignore") {
    const job = (n: number) => of(n).pipe(delay(n === 1 ? 30 : 10));
    return of(1, 2).pipe(
      {
        latest: switchMap(job),
        parallel: mergeMap(job),
        ordered: concatMap(job),
        ignore: exhaustMap(job),
      }[mode],
    );
  }
}
