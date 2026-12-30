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
  template: `<h1>Fetch the team directory</h1>
    @for (user of users(); track user.id) {
      <p>{{ user.name }}</p>
    }`,
})
export class App {
  users = signal<{ id: number; name: string }[]>([]);
  constructor() {
    inject(HttpClient)
      .get<{ id: number; name: string }[]>("/users.json")
      .subscribe((rows) => this.users.set(rows));
  }
}
