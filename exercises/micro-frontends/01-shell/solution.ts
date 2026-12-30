// Load the tile on demand through a typed module boundary. The local import simulates a remote without a second server. A production remote also needs version negotiation and a trusted manifest.
import { Component, Type, signal } from "@angular/core";
import { NgComponentOutlet } from "@angular/common";

@Component({
  selector: "micro-frontends-01-solution",
  imports: [NgComponentOutlet],
  host: { "(window:stock:select)": "receive($event)" },
  template: `<h1>Dashboard</h1>
    <ng-container *ngComponentOutlet="tile()" />{{ sku() }}
    @if (failed()) {
      Unavailable <button (click)="load()">Retry</button>
    }`,
})
export class Exercise {
  tile = signal<Type<unknown> | null>(null);
  failed = signal(false);
  sku = signal("");
  ngOnInit() {
    void this.load();
  }
  receive(event: Event) {}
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
