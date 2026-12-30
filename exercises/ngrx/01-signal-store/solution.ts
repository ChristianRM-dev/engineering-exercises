// A component-scoped store isolates queues. patchState updates the collection and the count derives from state.
import { Component } from "@angular/core";
import { inject, computed } from "@angular/core";
import {
  signalStore,
  withState,
  withComputed,
  withMethods,
  patchState,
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
  selector: "ngrx-01-solution",
  providers: [Queue],
  template: `<h1>SignalStore order queue</h1>
    <input #q value="A" /><button (click)="add(q.value)">Queue</button
    >{{ orders() }} · {{ count() }}`,
})
export class Exercise {
  store = inject(Queue);
  orders = this.store.orders;
  count = this.store.count;
  add(id: string) {
    this.store.add(id);
  }
}
