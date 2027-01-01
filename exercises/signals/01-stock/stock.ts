import { Component, computed, signal } from "@angular/core";

@Component({
  selector: "signals-01-review",
  templateUrl: "./stock.html",
  styleUrl: "./stock.css",
})
export class Exercise {
  count = signal(2);
  // Reading count here makes the label follow stock changes.
  status = computed(() => (this.count() ? "Available" : "Sold out"));
  pick() {
    this.count.update((n) => Math.max(0, n - 1));
  }
}
