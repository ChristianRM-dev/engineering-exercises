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
  ) {}
}
// TODO The dashboard deploys inventory independently. Configure Native Federation for shell and remote. Expose ./Tile on port 4201. Opening the shell on port 4200 renders Inventory from the remote.
