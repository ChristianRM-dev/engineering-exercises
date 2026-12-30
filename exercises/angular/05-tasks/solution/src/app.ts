import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { map } from "rxjs";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>Task CRUD</h1>
    <input #draft placeholder="New task" /><button
      (click)="add(draft.value); draft.value = ''"
    >
      Add
    </button>
    @for (t of tasks(); track t.id) {
      <div>
        <input #edit [value]="t.name" /><button
          (click)="rename(t.id, edit.value)"
        >
          Save</button
        ><button (click)="remove(t.id)">Delete</button>
      </div>
    }`,
})
export class App {
  tasks = signal([{ id: 1, name: "Review" }]);
  next = 2;
  add(name: string) {
    if (name.trim())
      this.tasks.update((rows) => [
        ...rows,
        { id: this.next++, name: name.trim() },
      ]);
  }
  rename(id: number, name: string) {
    if (name.trim())
      this.tasks.update((rows) =>
        rows.map((x) => (x.id === id ? { id, name: name.trim() } : x)),
      );
  }
  remove(id: number) {
    this.tasks.update((rows) => rows.filter((x) => x.id !== id));
  }
}
