// TODO A telemetry log appears out of order. Read trace and predict its four entries before running it. Explain the two queues. The prediction must equal the observed array without changing trace.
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
export const prediction = [];
export function demo() {
  return trace();
}
