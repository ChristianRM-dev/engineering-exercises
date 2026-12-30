import { Component } from "@angular/core";
import { signal } from "@angular/core";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Bridge search state</h1>
    <input #q (input)="query.set(q.value)" />{{ result() }}`,
})
export class App {
  // TODO The directory UI uses signals while search uses streams. Bridge a query to RxJS and expose the delayed uppercase response as a signal. Start blank. Typing ada displays ADA after 50 ms and stale responses cannot overwrite it.
  query = signal("");
  result = signal("");
}
