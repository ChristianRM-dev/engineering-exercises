import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";
import { map } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Cart totals</h1>
    @for (x of lines(); track x.name) {
      <p>
        {{ x.name }} × {{ x.qty }}<button (click)="change(x.name, -1)">−</button
        ><button (click)="change(x.name, 1)">+</button>
      </p>
    }
    {{ count() }} items · {{ total() }} cents`,
})
export class App {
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
