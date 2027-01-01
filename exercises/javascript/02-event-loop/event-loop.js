export function trace() {
  const events = ["start"];
  return new Promise((done) => {
    setTimeout(() => {
      events.push("timer");
      done(events);
    }, 0);
    // This microtask runs after the current stack and before the timer.
    Promise.resolve().then(() => events.push("promise"));
    events.push("end");
  });
}
export const prediction = ["start", "end", "promise", "timer"];
export function demo() {
  return trace();
}
