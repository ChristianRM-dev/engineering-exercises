// Promise.resolve().then captures synchronous exceptions. allSettled preserves order without short-circuiting.
export async function load(tasks) {
  const results = await Promise.allSettled(
    tasks.map((task) => Promise.resolve().then(task)),
  );
  return results.map((r) => (r.status === "fulfilled" ? r.value : null));
}
export function demo() {
  return load([
    () => Promise.resolve(3),
    () => Promise.reject("offline"),
    () => 5,
  ]);
}
