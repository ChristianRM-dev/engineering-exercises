// TODO An editor sends too many drafts. Return a trailing debounce wrapper preserving arguments and receiver. Calls a and b within 20 ms save only b after the final delay.
export function debounce(fn, ms) {
  return function (...args) {};
}
export function demo() {
  return new Promise((resolve) => {
    const save = debounce(resolve, 20);
    save("a");
    save("b");
    setTimeout(() => resolve("Pending"), 100);
  });
}
