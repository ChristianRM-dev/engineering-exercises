import { Component, Type, signal } from "@angular/core";
import { NgComponentOutlet } from "@angular/common";
import { loadRemoteModule } from "@angular-architects/native-federation";
@Component({
  selector: "lab-root",
  imports: [NgComponentOutlet],
  host: { "(window:stock:select)": "receive($event)" },
  template: `<h1>Dashboard</h1>
    <ng-container *ngComponentOutlet="tile()" />{{ sku() }}
    @if (failed()) {
      Unavailable <button (click)="load()">Retry</button>
    }`,
})
export class App {
  tile = signal<Type<unknown> | null>(null);
  failed = signal(false);
  sku = signal("");
  ngOnInit() {
    void this.load();
  }
  receive(event: Event) {}
  async load(
    fetchTile = () =>
      loadRemoteModule<{ Tile: Type<unknown> }>({
        remoteEntry: "http://localhost:4201/remoteEntry.json",
        exposedModule: "./Tile",
      }),
  ) {
    this.tile.set((await fetchTile()).Tile);
  }
}
// TODO A dashboard must tolerate a missing inventory bundle. Send a SKU from the remote to the shell and handle remote loading failures. Selecting Tea displays T1 in the shell. With the remote stopped a fresh shell shows Unavailable and Retry.
