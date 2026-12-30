// TODO A grid exports one column at a time. Use keyof and indexed access to infer the result element type from a valid column. Extracting IDs preserves order and duplicates. Empty input yields an empty array.
export function pluck(rows: readonly unknown[], key: string): unknown[] {
  return [];
}
export function demo() {
  return pluck([{ id: 2 }, { id: 2 }], "id");
}
