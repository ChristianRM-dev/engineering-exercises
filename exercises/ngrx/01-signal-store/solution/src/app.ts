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
  { providedIn: "root" },
  withState({ orders: [] as string[] }),
  withComputed(({ orders }) => ({ count: computed(() => orders().length) })),
  withMethods((store) => ({
    add(id: string) {
      if (id && !store.orders().includes(id))
        patchState(store, { orders: [...store.orders(), id] });
    },
  })),
);
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [],
  template: `<h1>SignalStore order queue</h1>
    <input #q value="A" /><button (click)="add(q.value)">Queue</button
    >{{ orders() }} · {{ count() }}`,
})
export class App {
  store = inject(Queue);
  orders = this.store.orders;
  count = this.store.count;
  add(id: string) {
    this.store.add(id);
  }
}
