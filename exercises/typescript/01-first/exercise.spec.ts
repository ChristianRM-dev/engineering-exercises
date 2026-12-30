import { it, expect } from "vitest";
import * as work from "./solution";
it("Generic first match", async () => {
  expect(work.demo()).toBe(3);
  expect(work.first([], () => true)).toBeUndefined();
});
