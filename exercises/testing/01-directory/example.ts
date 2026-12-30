import { Component } from "@angular/core";
import { inject, signal, Injectable } from "@angular/core";
import { HttpClient, provideHttpClient } from "@angular/common/http";

@Injectable({ providedIn: "root" })
export class Directory {
  private http = inject(HttpClient);
  load() {
    return this.http.get<string[]>("/names.json");
  }
}
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [provideHttpClient(), Directory];
@Component({
  selector: "testing-01-example",
  imports: [],
  template: `<h1>Test the directory</h1>
    {{ text() }}`,
})
export class Exercise {
  text = signal("Loading");
  constructor() {
    inject(Directory)
      .load()
      .subscribe({
        next: (v) => this.text.set(v.join(", ")),
        error: () => this.text.set("Offline"),
      });
  }
}
