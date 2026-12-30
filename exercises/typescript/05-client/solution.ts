// Indexed access connects the literal path to its result. Validate untrusted JSON at the boundary.
type Routes = { "/users": { name: string }[]; "/count": number };
const data: Routes = { "/users": [{ name: "Ada" }], "/count": 1 };
export async function get<K extends keyof Routes>(path: K): Promise<Routes[K]> {
  return data[path];
}
export function demo() {
  return get("/users");
}
