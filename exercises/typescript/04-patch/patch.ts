type Product = { id: string; name: string; stock: number };
type Summary = Pick<Product, "id" | "name">;
// Allow partial edits while keeping the ID out of the patch.
type Edit = Partial<Omit<Product, "id">>;
export type Inventory = Record<string, Product>;
export function update(row: Product, patch: Edit) {
  return { ...row, ...patch, id: row.id };
}
export function summary({ id, name }: Product): Summary {
  return { id, name };
}
export function demo() {
  return update({ id: "t", name: "Tea", stock: 0 }, { stock: 3 });
}
