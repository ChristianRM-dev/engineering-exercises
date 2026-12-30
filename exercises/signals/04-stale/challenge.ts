import { Component } from "@angular/core";
import { signal, effect } from "@angular/core";

@Component({
  selector: "signals-04-challenge",
  imports: [],
  template: `<h1>Repair stale totals</h1>
    <button (click)="add()">Dispatch</button>{{ count() }}`,
})
export class Exercise {
  // TODO A dispatch panel shows a stale count. Remove redundant synchronization effects and correct in-place signal updates. Two additions show 2 immediately and leave the original array empty.
  rows = signal<number[]>([]);
  count = signal(0);
  sync = effect(() => this.count.set(this.rows().length));
  add() {
    this.rows().push(1);
  }
}
