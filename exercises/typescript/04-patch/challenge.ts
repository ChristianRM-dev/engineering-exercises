// TODO Inventory edits must preserve identity. Use Pick for summaries, Omit and Partial for editable fields and Record for lookup. Patch stock immutably and return only ID and name in summaries.
type Product = { id: string; name: string; stock: number };
export function update(row: Product, patch: object) {
  return row;
}
export function summary(row: Product) {
  return row;
}
export function demo() {
  return update({ id: "t", name: "Tea", stock: 0 }, { stock: 3 });
}
