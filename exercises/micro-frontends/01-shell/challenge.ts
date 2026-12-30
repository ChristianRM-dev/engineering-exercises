import { Component, Type, signal } from "@angular/core";
import { NgComponentOutlet } from "@angular/common";

@Component({
  selector: "micro-frontends-01-challenge",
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
  ) {}
}
// TODO Load the Tile export on demand and display it inside the shell.
