import { expect, it } from "vitest";
import * as work from "./patch";
it("Product update contracts", async () => {
  expect(work.demo().stock).toBe(3);
  expect(work.summary(work.demo())).toEqual({ id: "t", name: "Tea" });
});
