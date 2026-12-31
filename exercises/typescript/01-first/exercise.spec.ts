import { expect, it } from "vitest";
import * as work from "./first";
it("Generic first match", async () => {
  expect(work.demo()).toBe(3);
  expect(work.first([], () => true)).toBeUndefined();
});
