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
  // TODO Search and upload share a timing pipeline. Write TestScheduler assertions for both modes using a-b---| as a source. With a at frame 0 and b at frame 2, parallel emits at 3 and 5 while latest emits only at 5.
  jobs(source: Observable<string>, parallel: boolean) {
    const job = (x: string) => of(x).pipe(delay(3));
    return source.pipe(parallel ? mergeMap(job) : switchMap(job));
  }
}
