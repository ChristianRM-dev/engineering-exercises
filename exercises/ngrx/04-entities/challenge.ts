import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { provideState, createReducer } from "@ngrx/store";

type Item = { id: string; name: string };
const reducer = createReducer({});
export const providers = [provideState("draftStock", reducer)];
@Component({
  selector: "ngrx-04-challenge",
  imports: [],
  template: `<h1>Normalize stock items</h1>
    <input #id value="A" /><input #name value="Tea" /><button
      (click)="save(id.value, name.value)"
    >
      Save
    </button>
    @for (row of rows(); track row.id) {
      <p>{{ row.name }}<button (click)="remove(row.id)">Delete</button></p>
    }`,
})
export class Exercise {
  // TODO An inventory list gets duplicate IDs during updates. Use NgRx Entity to normalize stock and expose all rows through a selector. Saving A twice updates its name without duplication. Delete A leaves no rows.
  rows = signal<Item[]>([]);
  save(id: string, name: string) {}
  remove(id: string) {}
}
