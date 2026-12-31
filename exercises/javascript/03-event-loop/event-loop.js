// The current stack completes first. Promise reactions drain as microtasks before the timer task.
export function trace() {
  const events = ["start"];
  return new Promise((done) => {
    setTimeout(() => {
      events.push("timer");
      done(events);
    }, 0);
    Promise.resolve().then(() => events.push("promise"));
    events.push("end");
  });
}
export const prediction = ["start", "end", "promise", "timer"];
export function demo() {
  return trace();
}
