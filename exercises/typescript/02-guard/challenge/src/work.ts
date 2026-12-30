// TODO A directory receives unknown JSON. Narrow unknown values to users with a finite numeric ID and nonempty string name. Reject arrays, null, blank names and string IDs.
export function isUser(x: unknown): x is { id: number; name: string } {
  return false;
}
export function demo() {
  return isUser({ id: 1, name: "Ada" });
}
