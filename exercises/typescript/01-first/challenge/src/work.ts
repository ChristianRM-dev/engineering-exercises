// TODO A dashboard needs the first matching row. Implement first for readonly arrays with an inferred predicate type. Return the first match or undefined for empty and unmatched inputs.
export function first<T>(
  rows: readonly T[],
  match: (row: T) => boolean,
): T | undefined {
  return undefined;
}
export function demo() {
  return first([1, 3, 4], (n) => n > 1);
}
