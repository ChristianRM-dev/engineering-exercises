import { Component, Type, signal } from "@angular/core";
import { NgComponentOutlet } from "@angular/common";

@Component({
  selector: "micro-frontends-02-challenge",
  imports: [NgComponentOutlet],
  host: { "(window:stock:select)": "receive($event)" },
  template: `<h1>Dashboard</h1>
    <button (click)="simulateFailure()">Simulate outage</button>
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
  simulateFailure() {
    this.tile.set(null);
    void this.load(() => Promise.reject(new Error("Unavailable"))).catch(
      () => {},
    );
  }
  async load(
    fetchTile: () => Promise<{ Tile: Type<unknown> }> = () => import("./tile"),
  ) {
    this.tile.set((await fetchTile()).Tile);
  }
}
// TODO A dashboard must tolerate a missing inventory bundle. Send a SKU from the remote to the shell and handle remote loading failures. Selecting Tea displays T1 in the shell. Simulate an outage and allow retry.
