// A computed signal derives the count synchronously. Returning a fresh array invalidates dependents.
import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";

@Component({
  selector: "signals-04-solution",
  imports: [],
  template: `<h1>Repair stale totals</h1>
    <button (click)="add()">Dispatch</button>{{ count() }}`,
})
export class Exercise {
  rows = signal<number[]>([]);
  count = computed(() => this.rows().length);
  add() {
    this.rows.update((rows) => [...rows, 1]);
  }
}
