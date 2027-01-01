import { Component, computed, signal } from "@angular/core";

@Component({
  selector: "signals-04-review",
  templateUrl: "./stale.html",
  styleUrl: "./stale.css",
})
export class Exercise {
  rows = signal<number[]>([]);
  count = computed(() => this.rows().length);
  add() {
    // A new array reference tells the computed count to update.
    this.rows.update((rows) => [...rows, 1]);
  }
}
