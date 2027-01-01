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
    // The slower first job makes the execution order visible.
    const job = (n: number) => of(n).pipe(delay(n === 1 ? 30 : 10));
    return of(1, 2).pipe(
      {
        latest: switchMap(job), // Cancel the previous job.
        parallel: mergeMap(job), // Run both jobs at once.
        ordered: concatMap(job), // Wait for the previous job.
        ignore: exhaustMap(job), // Ignore new jobs while busy.
      }[mode],
    );
  }
}
