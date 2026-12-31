// Constraining K to keyof T rules out misspelled columns. T[K] preserves nullable values.
export function pluck<T, K extends keyof T>(
  rows: readonly T[],
  key: K,
): T[K][] {
  return rows.map((row) => row[key]);
}
export function demo() {
  return pluck([{ id: 2 }, { id: 2 }], "id");
}
