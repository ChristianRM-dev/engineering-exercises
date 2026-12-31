// Reset state before each request and disable overlapping loads. Error handling stays inside the subscription so a new call can recover.
import { Component, DestroyRef, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { DirectoryService, User } from "./services/directory.service";

@Component({
  providers: [DirectoryService],
  selector: "angular-02-review",
  templateUrl: "./request-states.html",
  styleUrl: "./request-states.css",
})
export class Exercise {
  users = signal<User[]>([]);
  state = signal("loading");
  private readonly directory = inject(DirectoryService);
  private readonly destroyRef = inject(DestroyRef);
  constructor() {
    this.load();
  }
  load() {
    this.state.set("loading");
    this.users.set([]);
    this.directory
      .users()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (rows) => {
          this.users.set(rows);
          this.state.set(rows.length ? "Ready" : "No users");
        },
        error: () => this.state.set("Retry"),
      });
  }
}
