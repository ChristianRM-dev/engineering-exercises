type Routes = { "/users": { name: string }[]; "/count": number };
const data: Routes = { "/users": [{ name: "Ada" }], "/count": 1 };
// The route literal determines the response type.
export async function get<K extends keyof Routes>(path: K): Promise<Routes[K]> {
  return data[path];
}
export function demo() {
  return get("/users");
}
