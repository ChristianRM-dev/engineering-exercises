// Integer cents avoid fractional price drift. Immutable updates invalidate both computed values.
import { Component, computed, signal } from "@angular/core";

@Component({
  selector: "signals-02-review",
  templateUrl: "./cart.html",
  styleUrl: "./cart.css",
})
export class Exercise {
  lines = signal([
    { name: "Tea", price: 250, qty: 1 },
    { name: "Milk", price: 100, qty: 2 },
  ]);
  count = computed(() => this.lines().reduce((s, x) => s + x.qty, 0));
  total = computed(() => this.lines().reduce((s, x) => s + x.qty * x.price, 0));
  change(name: string, n: number) {
    this.lines.update((rows) =>
      rows.map((x) =>
        x.name === name ? { ...x, qty: Math.max(0, x.qty + n) } : x,
      ),
    );
  }
}
