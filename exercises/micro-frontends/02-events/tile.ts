import { Component } from "@angular/core";

@Component({
  selector: "inventory-tile",
  templateUrl: "./tile.html",
  styleUrl: "./tile.css",
})
export class Tile {
  select() {
    // Publish the SKU without importing the shell.
    window.dispatchEvent(new CustomEvent("stock:select", { detail: "T1" }));
  }
}
