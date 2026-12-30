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
  // TODO A picker checks remaining units. Start at two and derive availability from a writable signal. Three picks leave zero and display Sold out.
  count = signal(2);
  status = computed(() => "Pending");
  pick() {}
}
