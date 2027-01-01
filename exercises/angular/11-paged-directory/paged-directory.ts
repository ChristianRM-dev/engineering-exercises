import { Component, DestroyRef, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { DirectoryService, pageSize, User } from "./services/directory.service";

@Component({
  selector: "angular-11-review",
  providers: [DirectoryService],
  templateUrl: "./paged-directory.html",
  styleUrl: "./paged-directory.css",
})
export class Exercise {
  private readonly directory = inject(DirectoryService);
  private readonly destroyRef = inject(DestroyRef);
  private filter = "";
  readonly pageSize = pageSize;
  readonly page = signal(1);
  readonly rows = signal<User[]>([]);
  readonly status = signal<"loading" | "ready" | "error">("loading");

  constructor() {
    this.load(1);
  }

  search(name: string) {
    // A new filter starts a new result set.
    this.filter = name.trim();
    this.load(1);
  }

  load(page: number) {
    this.page.set(page);
    this.status.set("loading");
    this.directory
      .users(page, this.filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (users) => {
          this.rows.set(users);
          this.status.set("ready");
        },
        error: () => this.status.set("error"),
      });
  }
}
