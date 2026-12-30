import { Component } from "@angular/core";
import { inject, signal } from "@angular/core";
import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
  HttpInterceptorFn,
} from "@angular/common/http";

const identify: HttpInterceptorFn = (req, next) => next(req);
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [provideHttpClient(withInterceptors([identify]))];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Mark internal requests</h1>
    <button (click)="load()">Load</button>{{ result() }}`,
})
export class App {
  // TODO Support must identify requests from the dashboard. Register a functional interceptor that adds X-Client with value dashboard only for /users.json. The directory request carries the header and external requests remain unchanged.
  result = signal("");
  http = inject(HttpClient);
  load() {
    this.http.get("/users.json").subscribe(() => this.result.set("Loaded"));
  }
}
