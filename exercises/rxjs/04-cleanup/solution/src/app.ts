import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { interval } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Stop polling on destroy</h1>
    {{ ticks() }} ticks`,
})
export class App {
  ticks = signal(0);
  constructor() {
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.ticks.update((n) => n + 1));
  }
}
