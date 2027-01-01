import { createAction, createReducer, on, props } from "@ngrx/store";
export const load = createAction("[Users] Load"),
  success = createAction("[Users] Success", props<{ names: string[] }>()),
  failure = createAction("[Users] Failure");
// Each action maps to the status shown in the view.
export const reducer = createReducer(
  "Idle",
  on(load, () => "Loading"),
  on(success, (_, a) => (a.names.length ? a.names.join(", ") : "No users")),
  on(failure, () => "Offline"),
);
