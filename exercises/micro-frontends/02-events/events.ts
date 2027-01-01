import { NgComponentOutlet } from "@angular/common";
import { Component, Type, signal } from "@angular/core";

@Component({
  selector: "micro-frontends-02-review",
  imports: [NgComponentOutlet],
  host: { "(window:stock:select)": "receive($event)" },
  templateUrl: "./events.html",
  styleUrl: "./events.css",
})
export class Exercise {
  tile = signal<Type<unknown> | null>(null);
  failed = signal(false);
  sku = signal("");
  ngOnInit() {
    void this.load();
  }
  receive(event: Event) {
    // The tile sends its SKU in the custom event payload.
    this.sku.set((event as CustomEvent<string>).detail);
  }
  simulateFailure() {
    // Clear the previous tile before simulating a failed import.
    this.tile.set(null);
    void this.load(() => Promise.reject(new Error("Unavailable"))).catch(
      () => {},
    );
  }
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
