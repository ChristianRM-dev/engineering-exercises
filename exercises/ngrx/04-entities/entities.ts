// The adapter manages IDs and the entity map together. Upserting by stable ID prevents duplicate rows.
import { Component, inject } from "@angular/core";
import { createEntityAdapter, EntityState } from "@ngrx/entity";
import {
  createAction,
  createReducer,
  on,
  props,
  provideState,
  Store,
} from "@ngrx/store";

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
export const routeProviders = [provideState("stock", reducer)];
@Component({
  selector: "ngrx-04-review",
  templateUrl: "./entities.html",
  styleUrl: "./entities.css",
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
