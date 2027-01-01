import { Component, DestroyRef, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { DirectoryService } from "./services/directory.service";

@Component({
  providers: [DirectoryService],
  selector: "angular-08-review",
  templateUrl: "./interceptor.html",
  styleUrl: "./interceptor.css",
})
export class Exercise {
  result = signal("");
  private readonly directory = inject(DirectoryService);
  private readonly destroyRef = inject(DestroyRef);
  load() {
    this.result.set("Loading");
    // The interceptor adds the header outside the component.
    this.directory
      .users()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (rows) => this.result.set(rows.length ? "Loaded" : "No users"),
        error: () => this.result.set("Offline"),
      });
  }
}
