// A computed signal derives the count synchronously. Returning a fresh array invalidates dependents.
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
    this.rows.update((rows) => [...rows, 1]);
  }
}
