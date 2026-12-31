// HttpClient returns a cold stream. One subscription owns the request. Stable IDs preserve row identity during refresh.
import { Component, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { DirectoryService } from "./services/directory.service";

@Component({
  providers: [DirectoryService],
  selector: "angular-01-review",
  templateUrl: "./fetch-and-render.html",
  styleUrl: "./fetch-and-render.css",
})
export class Exercise {
  private readonly directory = inject(DirectoryService);
  readonly users = toSignal(this.directory.users(), {
    initialValue: [],
  });
}
