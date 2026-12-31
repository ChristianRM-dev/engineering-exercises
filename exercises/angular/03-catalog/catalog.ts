// Filter returns a fresh array so sorting preserves the input order for other views.
import { Component, computed, signal } from "@angular/core";

@Component({
  selector: "angular-03-review",
  templateUrl: "./catalog.html",
  styleUrl: "./catalog.css",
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
