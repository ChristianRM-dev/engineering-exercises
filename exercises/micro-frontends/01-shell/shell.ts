import { NgComponentOutlet } from "@angular/common";
import { Component, Type, signal } from "@angular/core";

@Component({
  selector: "micro-frontends-01-review",
  imports: [NgComponentOutlet],
  host: { "(window:stock:select)": "receive($event)" },
  templateUrl: "./shell.html",
  styleUrl: "./shell.css",
})
export class Exercise {
  tile = signal<Type<unknown> | null>(null);
  failed = signal(false);
  sku = signal("");
  ngOnInit() {
    void this.load();
  }
  receive(event: Event) {}
  // A lazy local import simulates a remote tile in one app.
  async load(
    fetchTile: () => Promise<{ Tile: Type<unknown> }> = () => import("./tile"),
  ) {
    this.failed.set(false);
    try {
      this.tile.set((await fetchTile()).Tile);
    } catch {
      this.failed.set(true);
    }
  }
}
