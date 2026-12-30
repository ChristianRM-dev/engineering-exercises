import { Component } from "@angular/core";
import { signal } from "@angular/core";

import { demo } from "./work.js";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Build a notification channel</h1>
    <button (click)="run()">Run</button>
    <pre>{{ result() }}</pre>`,
})
export class App {
  result = signal("Run the example");
  async run() {
    this.result.set(JSON.stringify(await demo()) ?? "No result");
  }
}
