import { expect, it } from "vitest";
import * as work from "./orders.js";
it("Group paid orders", async () => {
  expect(work.demo()).toEqual({ USD: 7 });
  expect(work.totals([])).toEqual({});
});
