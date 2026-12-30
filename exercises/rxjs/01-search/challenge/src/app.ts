import { signal } from "@angular/core";
import { Component } from "@angular/core";
import { of, Subject, Observable } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Debounce product search</h1>
    <button (click)="run()">Run</button>
    <pre>{{ log() }}</pre>`,
})
export class App {
  log = signal("");
  run() {
    this.log.set("");
    const terms = new Subject<string>();
    this.search(terms).subscribe((x) => this.log.set(String(x)));
    terms.next("a");
    terms.next("ad");
    setTimeout(() => terms.complete(), 500);
  }
  // TODO Fast typing produces obsolete results. Trim and deduplicate terms, wait 250 ms and cancel stale requests. A burst of a then ad produces only AD. Clearing returns an empty string.
  search(terms: Observable<string>) {
    return of("Pending");
  }
}
