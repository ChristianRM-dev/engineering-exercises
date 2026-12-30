import { it, expect } from "vitest";
import * as work from "./solution.js";
it("Partial dashboard failures", async () => {
  expect(await work.demo()).toEqual([3, null, 5]);
  expect(
    await work.load([
      () => {
        throw Error();
      },
    ]),
  ).toEqual([null]);
});
