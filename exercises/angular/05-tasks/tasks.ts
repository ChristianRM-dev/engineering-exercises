import { Component, DestroyRef, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Observable, finalize } from "rxjs";
import { Task, TasksService } from "./services/tasks.service";

@Component({
  selector: "angular-05-review",
  templateUrl: "./tasks.html",
  styleUrl: "./tasks.css",
  providers: [TasksService],
})
export class Exercise {
  private readonly service = inject(TasksService);
  private readonly destroyRef = inject(DestroyRef);
  readonly tasks = signal<Task[]>([]);
  readonly pending = signal(false);
  readonly error = signal("");

  constructor() {
    this.load();
  }
  load() {
    this.request(this.service.list(), (rows) => this.tasks.set(rows));
  }
  add(name: string) {
    if (name.trim())
      this.request(this.service.add(name.trim()), (task) =>
        this.tasks.update((rows) => [...rows, task]),
      );
  }
  rename(id: Task["id"], name: string) {
    if (name.trim())
      this.request(this.service.rename(id, name.trim()), (task) =>
        this.tasks.update((rows) =>
          rows.map((row) => (row.id === id ? task : row)),
        ),
      );
  }
  remove(id: Task["id"]) {
    this.request(this.service.remove(id), () =>
      this.tasks.update((rows) => rows.filter((row) => row.id !== id)),
    );
  }
  // Serialize edits and apply only confirmed server responses.
  private request<T>(source: Observable<T>, next: (value: T) => void) {
    if (this.pending()) return;
    this.pending.set(true);
    this.error.set("");
    source
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        // Unlock the form after success, failure or cancellation.
        finalize(() => this.pending.set(false)),
      )
      .subscribe({
        next,
        error: () =>
          this.error.set("Request failed. Reload the list and try again."),
      });
  }
}
