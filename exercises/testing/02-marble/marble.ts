import { Component } from "@angular/core";
import { delay, mergeMap, Observable, of, switchMap } from "rxjs";

@Component({
  selector: "testing-02-example",
  templateUrl: "./marble.html",
  styleUrl: "./marble.css",
})
export class Exercise {
  jobs(source: Observable<string>, parallel: boolean) {
    const job = (x: string) => of(x).pipe(delay(3));
    // Parallel jobs overlap. Switching cancels the unfinished job.
    return source.pipe(parallel ? mergeMap(job) : switchMap(job));
  }
}
