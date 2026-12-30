import { Component } from "@angular/core";
import { of, delay, switchMap, mergeMap, Observable } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Test overlapping jobs</h1>
    <p>Run npm test to inspect the virtual timeline.</p>`,
})
export class App {
  jobs(source: Observable<string>, parallel: boolean) {
    const job = (x: string) => of(x).pipe(delay(3));
    return source.pipe(parallel ? mergeMap(job) : switchMap(job));
  }
}
