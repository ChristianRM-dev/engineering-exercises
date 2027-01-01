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
    this.directory
      .users()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((v) => this.data.set(JSON.stringify(v)));
  }
  refresh() {
    // Discard the saved response before requesting fresh data.
    this.directory.invalidate();
    this.load();
  }
}
