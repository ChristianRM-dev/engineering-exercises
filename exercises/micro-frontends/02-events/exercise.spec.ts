import { expect, it } from "vitest";
import { Exercise } from "./events";
import { Tile } from "./tile";
it("loads the exposed component", async () => {
  const app = new Exercise();
  await app.load(async () => ({ Tile }));
  expect(app.tile()).toBe(Tile);
});
it("recovers and receives the selected SKU", async () => {
  const app = new Exercise();
  await app.load(async () => {
    throw Error();
  });
  expect(app.failed()).toBe(true);
  await app.load(async () => ({ Tile }));
  expect(app.failed()).toBe(false);
  window.addEventListener("stock:select", (e) => app.receive(e), {
    once: true,
  });
  new Tile().select();
  expect(app.sku()).toBe("T1");
});
