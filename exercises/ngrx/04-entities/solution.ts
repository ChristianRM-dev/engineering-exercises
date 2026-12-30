// The adapter manages IDs and the entity map together. Upserting by stable ID prevents duplicate rows.
import { Component } from "@angular/core";
import { inject } from "@angular/core";
import {
  Store,
  provideState,
  createAction,
  createReducer,
  on,
  props,
} from "@ngrx/store";
import { createEntityAdapter, EntityState } from "@ngrx/entity";

type Item = { id: string; name: string };
const adapter = createEntityAdapter<Item>();
const save = createAction("[Stock] Save", props<Item>()),
  remove = createAction("[Stock] Delete", props<{ id: string }>());
const reducer = createReducer(
  adapter.getInitialState(),
  on(save, (state, { id, name }) => adapter.upsertOne({ id, name }, state)),
  on(remove, (state, { id }) => adapter.removeOne(id, state)),
);
const selectors = adapter.getSelectors(
  (s: { stock: EntityState<Item> }) => s.stock,
);
export const providers = [provideState("stock", reducer)];
@Component({
  selector: "ngrx-04-solution",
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
  store = inject(Store);
  rows = this.store.selectSignal(selectors.selectAll);
  save(id: string, name: string) {
    this.store.dispatch(save({ id, name }));
  }
  remove(id: string) {
    this.store.dispatch(remove({ id }));
  }
}
