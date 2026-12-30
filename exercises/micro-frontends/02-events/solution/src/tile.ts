import { Component } from "@angular/core";
@Component({
  selector: "lab-root",
  template: '<h2>Inventory</h2><button (click)="select()">Tea</button>',
})
export class Tile {
  select() {
    window.dispatchEvent(new CustomEvent("stock:select", { detail: "T1" }));
  }
}
