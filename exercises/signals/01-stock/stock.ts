// Computed values track reads and need no synchronization effect.
import { Component, computed, signal } from "@angular/core";

@Component({
  selector: "signals-01-review",
  templateUrl: "./stock.html",
  styleUrl: "./stock.css",
})
export class Exercise {
  count = signal(2);
  status = computed(() => (this.count() ? "Available" : "Sold out"));
  pick() {
    this.count.update((n) => Math.max(0, n - 1));
  }
}
