import { Component } from "@angular/core";
import { signal, computed } from "@angular/core";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Stock counter</h1>
    <button (click)="pick()">Pick</button>{{ count() }} {{ status() }}`,
})
export class App {
  count = signal(2);
  status = computed(() => (this.count() ? "Available" : "Sold out"));
  pick() {
    this.count.update((n) => Math.max(0, n - 1));
  }
}
