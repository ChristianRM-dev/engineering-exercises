export function isUser(x: unknown): x is { id: number; name: string } {
  return (
    // Exclude null and arrays before checking the user fields.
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
