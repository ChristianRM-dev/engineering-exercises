import { it, expect } from "vitest";
import * as work from "./solution.js";
it("Predict event order", async () => {
  expect(await work.trace()).toEqual(work.prediction);
});
