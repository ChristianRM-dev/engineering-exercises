// HttpClient returns a cold stream. One subscription owns the request. Stable IDs preserve row identity during refresh.
import { Component } from "@angular/core";
import { inject, signal } from "@angular/core";
import { HttpClient, provideHttpClient } from "@angular/common/http";

export const providers = [provideHttpClient()];
@Component({
  selector: "angular-01-solution",
  imports: [],
  template: `<h1>Fetch the team directory</h1>
    @for (user of users(); track user.id) {
      <p>{{ user.name }}</p>
    }`,
})
export class Exercise {
  users = signal<{ id: number; name: string }[]>([]);
  constructor() {
    inject(HttpClient)
      .get<{ id: number; name: string }[]>("/users.json")
      .subscribe((rows) => this.users.set(rows));
  }
}
