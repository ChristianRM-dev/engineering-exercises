import { Component, inject } from "@angular/core";
import { provideEffects } from "@ngrx/effects";
import { provideState, Store } from "@ngrx/store";
import { DirectoryService } from "./services/directory.service";

import { Lookup } from "./users.effects";
import { load, reducer } from "./users.state";
// Register the feature state and effect when this route loads.
export const routeProviders = [
  DirectoryService,
  provideState("status", reducer),
  provideEffects(Lookup),
];
@Component({
  selector: "ngrx-03-review",
  templateUrl: "./effects.html",
  styleUrl: "./effects.css",
})
export class Exercise {
  store = inject(Store<{ status: string }>);
  status = this.store.selectSignal((s) => s.status);
  load() {
    this.store.dispatch(load());
  }
}
