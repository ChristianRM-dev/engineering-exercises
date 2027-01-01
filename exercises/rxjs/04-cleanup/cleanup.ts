import { Component, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { interval } from "rxjs";

@Component({
  selector: "rxjs-04-review",
  templateUrl: "./cleanup.html",
  styleUrl: "./cleanup.css",
})
export class Exercise {
  ticks = signal(0);
  constructor() {
    interval(1000)
      // Leaving the page stops the interval.
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.ticks.update((n) => n + 1));
  }
}
