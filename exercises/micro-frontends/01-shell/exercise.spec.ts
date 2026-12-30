import { it, expect } from "vitest";
import { Exercise } from "./solution";
import { Tile } from "./tile";
it("loads the exposed component", async () => {
  const app = new Exercise();
  await app.load(async () => ({ Tile }));
  expect(app.tile()).toBe(Tile);
});
