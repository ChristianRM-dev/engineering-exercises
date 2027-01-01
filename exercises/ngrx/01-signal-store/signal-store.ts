import { Component, computed, inject } from "@angular/core";
import {
  patchState,
  signalStore,
  // Derive the count from the queue so the two cannot drift apart.
  withComputed,
  withMethods,
  withState,
} from "@ngrx/signals";

const Queue = signalStore(
  withState({ orders: [] as string[] }),
  withComputed(({ orders }) => ({ count: computed(() => orders().length) })),
  withMethods((store) => ({
    add(id: string) {
      if (id && !store.orders().includes(id))
        patchState(store, { orders: [...store.orders(), id] });
    },
  })),
);

@Component({
  selector: "ngrx-01-review",
  providers: [Queue],
  templateUrl: "./signal-store.html",
  styleUrl: "./signal-store.css",
})
export class Exercise {
  store = inject(Queue);
  orders = this.store.orders;
  count = this.store.count;
  add(id: string) {
    this.store.add(id);
  }
}
