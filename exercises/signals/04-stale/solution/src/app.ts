import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Repair stale totals</h1>
    <button (click)="add()">Dispatch</button>{{ count() }}`,
})
export class App {
  rows = signal<number[]>([]);
  count = computed(() => this.rows().length);
  add() {
    this.rows.update((rows) => [...rows, 1]);
  }
}
