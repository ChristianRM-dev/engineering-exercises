// TODO Independent widgets should survive a failing neighbor. Start all loaders concurrently and retain input order. Return values for successes and null for each rejection or synchronous throw.
export async function load(tasks) {
  return [];
}
export function demo() {
  return load([
    () => Promise.resolve(3),
    () => Promise.reject("offline"),
    () => 5,
  ]);
}
