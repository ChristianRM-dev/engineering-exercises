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
      // Snapshot the listeners so edits during delivery affect the next event.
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
