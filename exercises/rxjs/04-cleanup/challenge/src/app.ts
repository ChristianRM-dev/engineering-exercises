import { Component } from "@angular/core";
import { signal } from "@angular/core";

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
  // TODO A dashboard leaks active timers after navigation. Tie a one-second interval to the component lifecycle. Two seconds produce two ticks. Destroying the component stops further changes.
  ticks = signal(0);
  constructor() {
    interval(1000).subscribe(() => this.ticks.update((n) => n + 1));
  }
}
