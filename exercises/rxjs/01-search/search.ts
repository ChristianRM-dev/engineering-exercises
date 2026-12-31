// switchMap unsubscribes the previous inner stream on each debounced term. Cancellation depends on transport teardown.
import { Component, signal } from "@angular/core";
import {
  debounceTime,
  delay,
  distinctUntilChanged,
  map,
  Observable,
  of,
  Subject,
  switchMap,
} from "rxjs";

@Component({
  selector: "rxjs-01-review",
  templateUrl: "./search.html",
  styleUrl: "./search.css",
})
export class Exercise {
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
