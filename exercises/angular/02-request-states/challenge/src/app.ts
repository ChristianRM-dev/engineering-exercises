import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { provideHttpClient } from "@angular/common/http";
import { retry } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [provideHttpClient()];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Directory request states</h1>
    <p>{{ state() }}</p>
    @if (state() === "Retry") {
      <button (click)="load()">Retry</button>
    }
    @for (user of users(); track user.id) {
      <p>{{ user.name }}</p>
    }`,
})
export class App {
  // TODO Operators need to distinguish an outage from an empty team. Show loading at startup and allow retry after failure. Render names on success, No users for [] and Retry on HTTP errors.
  users = signal<{ id: number; name: string }[]>([]);
  state = signal("idle");
  load() {}
}
