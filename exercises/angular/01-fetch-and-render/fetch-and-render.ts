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
  // The template sees an empty list until the first response.
  readonly users = toSignal(this.directory.users(), {
    initialValue: [],
  });
}
