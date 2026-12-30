// Only the combined preview resolves Native Federation to this adapter.
import type { Type } from "@angular/core";
export let loadTile: () => Promise<{ Tile: Type<unknown> }>;
export function useLocalTile(load: typeof loadTile) {
  loadTile = load;
}
export async function loadRemoteModule<T>(options: {
  exposedModule: string;
  remoteEntry: string;
}): Promise<T> {
  if (options.exposedModule !== "./Tile") throw Error("Unknown preview module");
  return (await loadTile()) as T;
}
