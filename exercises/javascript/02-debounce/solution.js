// Each wrapper owns one timer. An arrow callback captures the receiver from the latest invocation.
export function debounce(fn, ms) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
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
