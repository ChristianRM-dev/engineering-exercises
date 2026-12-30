import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Filter inventory</h1>
    <input #q placeholder="Search" (input)="query.set(q.value)" /><label
      ><input type="checkbox" #c (change)="stock.set(c.checked)" />Stock
      only</label
    >
    @for (x of rows(); track x.name) {
      <p>{{ x.name }} · {{ x.price }}</p>
    }`,
})
export class App {
  items = [
    { name: "Coffee", price: 5, available: true },
    { name: "Tea", price: 2, available: false },
  ];
  query = signal("");
  stock = signal(false);
  rows = computed(() =>
    this.items
      .filter(
        (x) =>
          x.name.toLowerCase().includes(this.query().trim().toLowerCase()) &&
          (!this.stock() || x.available),
      )
      .sort((a, b) => a.price - b.price),
  );
}
