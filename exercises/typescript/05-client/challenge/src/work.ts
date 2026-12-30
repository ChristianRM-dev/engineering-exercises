// TODO Two endpoints return incompatible shapes. Infer response types from route literals and reject unsupported routes at compile time. Awaiting /count gives 1 and /users returns an array containing Ada.
type Routes = { "/users": { name: string }[]; "/count": number };
const data: Routes = { "/users": [{ name: "Ada" }], "/count": 1 };
export async function get(path: string): Promise<unknown> {
  return null;
}
export function demo() {
  return get("/users");
}
