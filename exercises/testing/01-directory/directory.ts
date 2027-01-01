import { Component, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { DirectoryService } from "./services/directory.service";

@Component({
  providers: [DirectoryService],
  selector: "testing-01-example",
  templateUrl: "./directory.html",
  styleUrl: "./directory.css",
})
export class Exercise {
  // Keep this state until the request succeeds or fails.
  text = signal("Loading");
  private readonly directory = inject(DirectoryService);
  constructor() {
    this.directory
      .names()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (v) => this.text.set(v.join(", ")),
        error: () => this.text.set("Offline"),
      });
  }
}
