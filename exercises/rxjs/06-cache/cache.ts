import { Component, DestroyRef, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { DirectoryService } from "./services/directory.service";

@Component({
  providers: [DirectoryService],
  selector: "rxjs-06-review",
  templateUrl: "./cache.html",
  styleUrl: "./cache.css",
})
export class Exercise {
  private readonly directory = inject(DirectoryService);
  private readonly destroyRef = inject(DestroyRef);
  data = signal("");
  load() {
    this.data.set("Loading");
    this.directory
      .users()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (rows) =>
          this.data.set(rows.length ? JSON.stringify(rows) : "No users"),
        error: () => this.data.set("Offline"),
      });
  }
  refresh() {
    // Discard the saved response before requesting fresh data.
    this.directory.invalidate();
    this.load();
  }
}
