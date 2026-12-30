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
  // TODO Warehouse staff need a compact product finder. Search by trimmed case-insensitive substring, toggle stock only and sort by price ascending. Blank search shows all rows. Stock only excludes Tea.
  items = [
    { name: "Coffee", price: 5, available: true },
    { name: "Tea", price: 2, available: false },
  ];
  query = signal("");
  stock = signal(false);
  rows = computed(() => this.items);
}
