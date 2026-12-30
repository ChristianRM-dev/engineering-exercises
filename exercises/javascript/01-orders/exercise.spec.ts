import { it, expect } from "vitest";
import * as work from "./solution.js";
it("Group paid orders", async () => {
  expect(work.demo()).toEqual({ USD: 7 });
  expect(work.totals([])).toEqual({});
});
