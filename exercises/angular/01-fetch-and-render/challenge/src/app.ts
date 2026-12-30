import { Component } from "@angular/core";
import { signal } from "@angular/core";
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
  // TODO Support needs a directory on page load. Request /users.json once with HttpClient and render names keyed by ID. Ada appears before Lin. An empty response leaves no rows.
  users = signal<{ id: number; name: string }[]>([]);
}
