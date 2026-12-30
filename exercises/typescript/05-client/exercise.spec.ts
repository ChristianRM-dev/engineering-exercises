import { it, expect } from "vitest";
import * as work from "./solution";
it("Type an API client", async () => {
  expect(await work.get("/count")).toBe(1);
  expect(await work.demo()).toEqual([{ name: "Ada" }]);
});
