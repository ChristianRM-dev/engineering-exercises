// takeUntilDestroyed binds the subscription to the injection context without a separate subject.
import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { interval } from "rxjs";

@Component({
  selector: "rxjs-04-solution",
  imports: [],
  template: `<h1>Stop polling on destroy</h1>
    {{ ticks() }} ticks`,
})
export class Exercise {
  ticks = signal(0);
  constructor() {
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.ticks.update((n) => n + 1));
  }
}
