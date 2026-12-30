import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";

@Component({
  selector: "signals-01-challenge",
  imports: [],
  template: `<h1>Stock counter</h1>
    <button (click)="pick()">Pick</button>{{ count() }} {{ status() }}`,
})
export class Exercise {
  // TODO A picker checks remaining units. Start at two and derive availability from a writable signal. Three picks leave zero and display Sold out.
  count = signal(2);
  status = computed(() => "Pending");
  pick() {}
}
