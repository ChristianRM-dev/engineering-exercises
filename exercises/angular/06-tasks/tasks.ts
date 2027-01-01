import { Component, DestroyRef, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Observable, finalize } from "rxjs";
import { Priority, Task, TasksService } from "./services/tasks.service";

@Component({
  selector: "angular-05-review",
  templateUrl: "./tasks.html",
  styleUrl: "./tasks.css",
  imports: [ReactiveFormsModule],
  providers: [TasksService],
})
export class Exercise {
  private readonly service = inject(TasksService);
  private readonly destroyRef = inject(DestroyRef);
  readonly tasks = signal<Task[]>([]);
  readonly pending = signal(false);
  readonly error = signal("");

  readonly editingId = signal<string | null>(null);
  readonly form = new FormGroup({
    name: new FormControl("", {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(60),
      ],
    }),
    description: new FormControl("", {
      nonNullable: true,
      validators: [Validators.maxLength(200)],
    }),
    priority: new FormControl<Priority>("Medium", {
      nonNullable: true,
      validators: [Validators.required],
    }),
    completed: new FormControl(false, { nonNullable: true }),
  });

  constructor() {
    this.load();
  }
  load() {
    this.request(this.service.list(), (rows) => this.tasks.set(rows));
  }
  edit(task: Task) {
    this.editingId.set(task.id);
    // Supply defaults for tasks created before the form expanded.
    this.form.reset({
      name: task.name,
      description: task.description ?? "",
      priority: task.priority ?? "Medium",
      completed: task.completed ?? false,
    });
  }

  cancel() {
    this.editingId.set(null);
    this.form.reset();
  }

  save() {
    const { name, description } = this.form.controls;
    // Validate the same trimmed value that the API receives.
    name.setValue(name.value.trim());
    description.setValue(description.value.trim());
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const draft = this.form.getRawValue();
    const id = this.editingId();
    const request =
      id === null ? this.service.add(draft) : this.service.update(id, draft);

    this.request(request, (saved) => {
      this.tasks.update((rows) =>
        id === null
          ? [...rows, saved]
          : rows.map((row) => (row.id === id ? saved : row)),
      );
      // Keep the draft until the server confirms the write.
      this.cancel();
    });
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
