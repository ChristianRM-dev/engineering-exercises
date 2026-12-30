// Filter returns a fresh array so sorting preserves the input order for other views.
import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";

@Component({
  selector: "angular-03-solution",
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
export class Exercise {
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
