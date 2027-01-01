import { expect, it } from "vitest";
import * as work from "./event-loop.js";
it("Predict event order", async () => {
  expect(await work.trace()).toEqual(work.prediction);
});
