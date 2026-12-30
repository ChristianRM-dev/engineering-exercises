import { Component } from "@angular/core";
import { signal } from "@angular/core";

import { interval } from "rxjs";

@Component({
  selector: "rxjs-04-challenge",
  imports: [],
  template: `<h1>Stop polling on destroy</h1>
    {{ ticks() }} ticks`,
})
export class Exercise {
  // TODO A dashboard leaks active timers after navigation. Tie a one-second interval to the component lifecycle. Two seconds produce two ticks. Destroying the component stops further changes.
  ticks = signal(0);
  constructor() {
    interval(1000).subscribe(() => this.ticks.update((n) => n + 1));
  }
}
