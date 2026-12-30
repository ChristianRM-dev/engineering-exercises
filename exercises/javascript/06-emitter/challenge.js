// TODO Multiple panels subscribe to local updates. Use a closure to expose subscribe and emit. Return an idempotent unsubscribe per subscription. Two subscriptions to the same callback receive two calls. Removing one leaves the other active.
export function channel() {
  return {
    subscribe(fn) {
      return () => {};
    },
    emit(value) {},
  };
}
export function demo() {
  return (() => {
    const c = channel(),
      seen = [];
    const off = c.subscribe((x) => seen.push(x));
    c.emit(1);
    off();
    c.emit(2);
    return seen;
  })();
}
