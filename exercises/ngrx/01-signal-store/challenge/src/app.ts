import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { of } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>SignalStore order queue</h1>
    <input #q value="A" /><button (click)="add(q.value)">Queue</button
    >{{ orders() }} · {{ count() }}`,
})
export class App {
  // TODO A dispatcher needs a local order queue. Use SignalStore to expose orders, a derived count and an enqueue method. Adding A twice leaves one order and a count of one.
  orders = signal<string[]>([]);
  count = signal(0);
  add(id: string) {}
}
