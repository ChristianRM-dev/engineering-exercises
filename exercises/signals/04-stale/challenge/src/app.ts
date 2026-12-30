import { Component } from "@angular/core";
import { signal, effect } from "@angular/core";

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
  // TODO A dispatch panel shows a stale count. Remove redundant synchronization effects and correct in-place signal updates. Two additions show 2 immediately and leave the original array empty.
  rows = signal<number[]>([]);
  count = signal(0);
  sync = effect(() => this.count.set(this.rows().length));
  add() {
    this.rows().push(1);
  }
}
