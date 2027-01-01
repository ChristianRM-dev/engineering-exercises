import { Component, DestroyRef, inject, signal } from "@angular/core";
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
  private readonly destroyRef = inject(DestroyRef);
  constructor() {
    this.load();
  }
  load() {
    this.text.set("Loading");
    this.directory
      .names()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (rows) =>
          this.text.set(rows.length ? rows.join(", ") : "No users"),
        error: () => this.text.set("Offline"),
      });
  }
}
