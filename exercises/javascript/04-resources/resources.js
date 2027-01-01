export async function load(tasks) {
  // Keep input order even when some tasks fail.
  const results = await Promise.allSettled(
    // Running each task in a promise also catches synchronous throws.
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
