import { it, expect } from "vitest";
import * as work from "./solution";
it("Validate user payloads", async () => {
  expect(work.demo()).toBe(true);
  expect(work.isUser(null)).toBe(false);
  expect(work.isUser({ id: "1", name: "Ada" })).toBe(false);
});
