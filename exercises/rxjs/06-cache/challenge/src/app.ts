import { Component } from "@angular/core";
import { inject, signal } from "@angular/core";
import { HttpClient, provideHttpClient } from "@angular/common/http";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [provideHttpClient()];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Share directory requests</h1>
    <button (click)="load()">Load</button
    ><button (click)="refresh()">Refresh</button>{{ data() }}`,
})
export class App {
  // TODO Two panels request the same directory. Share one in-flight HTTP call and replay its result for the component lifetime. A late subscriber reuses the response. Explicit refresh invalidates it and starts a new call.
  http = inject(HttpClient);
  data = signal("");
  load() {
    this.users().subscribe((v) => this.data.set(JSON.stringify(v)));
  }
  users() {
    return this.http.get("/users.json");
  }
  refresh() {}
}
