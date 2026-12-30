import { it, expect } from "vitest";
import { App } from "./app";
import { Tile } from "./tile";
it("loads the exposed component", async () => {
  const app = new App();
  await app.load(async () => ({ Tile }));
  expect(app.tile()).toBe(Tile);
});
