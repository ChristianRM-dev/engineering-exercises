import { it, expect } from "vitest";
import * as work from "./solution";
it("Product update contracts", async () => {
  expect(work.demo().stock).toBe(3);
  expect(work.summary(work.demo())).toEqual({ id: "t", name: "Tea" });
});
