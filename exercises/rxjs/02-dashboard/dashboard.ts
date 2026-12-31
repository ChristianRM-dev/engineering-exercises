// forkJoin needs completion. combineLatest only needs a value from every source and can update repeatedly.
import { Component, signal } from "@angular/core";
import { combineLatest, forkJoin, map, Observable, of } from "rxjs";

@Component({
  selector: "rxjs-02-review",
  templateUrl: "./dashboard.html",
  styleUrl: "./dashboard.css",
})
export class Exercise {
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
