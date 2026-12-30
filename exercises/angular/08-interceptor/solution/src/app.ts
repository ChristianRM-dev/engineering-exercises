import { Component } from "@angular/core";
import { inject, signal } from "@angular/core";
import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
  HttpInterceptorFn,
} from "@angular/common/http";

const identify: HttpInterceptorFn = (req, next) =>
  next(
    req.url === "/users.json"
      ? req.clone({ setHeaders: { "X-Client": "dashboard" } })
      : req,
  );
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
  result = signal("");
  http = inject(HttpClient);
  load() {
    this.http.get("/users.json").subscribe(() => this.result.set("Loaded"));
  }
}
