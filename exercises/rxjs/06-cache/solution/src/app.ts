import { Component } from "@angular/core";
import { inject, signal } from "@angular/core";
import { HttpClient, provideHttpClient } from "@angular/common/http";
import { shareReplay, Observable } from "rxjs";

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
  http = inject(HttpClient);
  data = signal("");
  load() {
    this.users().subscribe((v) => this.data.set(JSON.stringify(v)));
  }
  private cached?: Observable<unknown>;
  users() {
    return (this.cached ??= this.http
      .get("/users.json")
      .pipe(shareReplay({ bufferSize: 1, refCount: true })));
  }
  refresh() {
    this.cached = undefined;
    this.load();
  }
}
