export function debounce(fn, ms) {
  let timer;
  return function (...args) {
    // Only the last call in a burst gets to run.
    clearTimeout(timer);
    // Keep the caller's receiver and arguments until the timer fires.
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}
export function demo() {
  return new Promise((resolve) => {
    const save = debounce(resolve, 20);
    save("a");
    save("b");
    setTimeout(() => resolve("Pending"), 100);
  });
}
