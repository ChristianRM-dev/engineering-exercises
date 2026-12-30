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
  users = signal<{ id: number; name: string }[]>([]);
  state = signal("loading");
  private http = inject(HttpClient);
  constructor() {
    this.load();
  }
  load() {
    this.state.set("loading");
    this.users.set([]);
    this.http.get<{ id: number; name: string }[]>("/users.json").subscribe({
      next: (rows) => {
        this.users.set(rows);
        this.state.set(rows.length ? "Ready" : "No users");
      },
      error: () => this.state.set("Retry"),
    });
  }
}
