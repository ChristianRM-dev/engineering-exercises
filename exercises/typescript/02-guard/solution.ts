// Check object shape before property access. Type predicates are promises the compiler cannot verify.
export function isUser(x: unknown): x is { id: number; name: string } {
  return (
    typeof x === "object" &&
    x !== null &&
    !Array.isArray(x) &&
    "id" in x &&
    typeof x.id === "number" &&
    Number.isFinite(x.id) &&
    "name" in x &&
    typeof x.name === "string" &&
    !!x.name.trim()
  );
}
export function demo() {
  return isUser({ id: 1, name: "Ada" });
}
