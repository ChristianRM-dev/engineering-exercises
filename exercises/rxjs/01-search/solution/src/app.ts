import { signal } from "@angular/core";
import { Component } from "@angular/core";
import {
  of,
  map,
  delay,
  switchMap,
  Subject,
  debounceTime,
  distinctUntilChanged,
  Observable,
} from "rxjs";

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
  search(terms: Observable<string>) {
    return terms.pipe(
      map((x) => x.trim()),
      debounceTime(250),
      distinctUntilChanged(),
      switchMap((q) => (q ? of(q.toUpperCase()).pipe(delay(100)) : of(""))),
    );
  }
}
