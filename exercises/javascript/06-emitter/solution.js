// A wrapper per registration isolates duplicates. Snapshotting the set defers mid-delivery membership changes to the next event.
export function channel() {
  const listeners = new Set();
  return {
    subscribe(fn) {
      const listener = (value) => fn(value);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    emit(value) {
      for (const listener of [...listeners]) listener(value);
    },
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
