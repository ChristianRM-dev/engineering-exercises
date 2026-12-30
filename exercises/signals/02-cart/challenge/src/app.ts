import { Component } from "@angular/core";
import { signal } from "@angular/core";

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
  // TODO A cashier adjusts order quantities. Compute item count and total cents from cart lines. Prevent negative quantities. Initially show 3 items and 450 cents. Removing Tea leaves 2 and 200.
  lines = signal([
    { name: "Tea", price: 250, qty: 1 },
    { name: "Milk", price: 100, qty: 2 },
  ]);
  count = signal(0);
  total = signal(0);
  change(name: string, n: number) {}
}
