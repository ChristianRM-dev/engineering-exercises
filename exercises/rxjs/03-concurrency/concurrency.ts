// Switch discards stale work. Merge overlaps jobs. Concat queues them. Exhaust ignores additional triggers while busy.
import { Component, signal } from "@angular/core";
import { concatMap, delay, exhaustMap, mergeMap, of, switchMap } from "rxjs";

@Component({
  selector: "rxjs-03-review",
  templateUrl: "./concurrency.html",
  styleUrl: "./concurrency.css",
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
