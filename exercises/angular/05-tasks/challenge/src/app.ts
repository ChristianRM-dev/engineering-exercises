import { Component } from "@angular/core";
import { signal } from "@angular/core";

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
  // TODO Reviewers maintain a local work queue. List tasks and support create, rename and delete by stable ID. Ignore blank names and preserve other rows when editing or removing a task.
  tasks = signal([{ id: 1, name: "Review" }]);
  add(name: string) {}
  rename(id: number, name: string) {}
  remove(id: number) {}
}
