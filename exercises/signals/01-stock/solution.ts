// Computed values track reads and need no synchronization effect.
import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";

@Component({
  selector: "signals-01-solution",
  imports: [],
  template: `<h1>Stock counter</h1>
    <button (click)="pick()">Pick</button>{{ count() }} {{ status() }}`,
})
export class Exercise {
  count = signal(2);
  status = computed(() => (this.count() ? "Available" : "Sold out"));
  pick() {
    this.count.update((n) => Math.max(0, n - 1));
  }
}
