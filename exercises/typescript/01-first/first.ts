export function first<T>(
  rows: readonly T[],
  match: (row: T) => boolean,
): T | undefined {
  // The result keeps the input item type, or is undefined if none match.
  return rows.find(match);
}
export function demo() {
  return first([1, 3, 4], (n) => n > 1);
}
