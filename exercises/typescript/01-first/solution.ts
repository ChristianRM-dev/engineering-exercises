// A type parameter connects the input, predicate and optional result without casts.
export function first<T>(
  rows: readonly T[],
  match: (row: T) => boolean,
): T | undefined {
  return rows.find(match);
}
export function demo() {
  return first([1, 3, 4], (n) => n > 1);
}
